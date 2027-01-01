// ---------------------------------------------------------------------------
// Overview: the players of a room, of a list or of the home
// ---------------------------------------------------------------------------
import { MC_ROOM_TYPES } from "./scene-rooms.js";
import { F, ICONS } from "./core.js";
import { ACCENTS, DEVICE_PICTURES, FINISH, PICTURES, PICTURE_NAMES, SCENE_STYLE, artOf, duration, esc, familyOf, groupOf, has, iconClass, idleSession, isActive, isOff, isPlaying, kindFor, nameOf, offline, platformOf, position, remoteOf, svgIcon, t } from "./helpers.js";
import { fitScene } from "./scene-banner.js";
import { PICTURE_LABELS } from "./visual-editors.js";
import { STILL_STYLE } from "./styles.js";
import { OvCard } from "./overview-base.js";
import { ovEditor } from "./overview-editor.js";

const TONES = { active: "var(--info-color, #039be5)", warn: "var(--warning-color, #ffa600)", ok: "var(--success-color, #43a047)", crit: "var(--error-color, #db4437)", idle: "var(--secondary-text-color, #9e9e9e)" };
const SERVICES = { play: "media_play", pause: "media_pause", stop: "media_stop", previous: "media_previous_track", next: "media_next_track", on: "turn_on", off: "turn_off" };

export class MediaOverviewCard extends OvCard {
  static tag = "media-overview-card";
  static full = "media-card";
  static defaults = { illustration: true, illustration_theme: "auto", room_type: "auto", columns: 2, reduce_motion: false };
  static styles = `:host { --mc-idle: var(--secondary-text-color, #9e9e9e); }${SCENE_STYLE}${STILL_STYLE}
    .banner .ground { display: none; }
    .banner .sub { font-size: 13px; }
    .pic .pic { width: 48px; height: 48px; padding: 0; background: none; }
    .pic:has(img) { padding: 0; }
    .pic img { width: 100%; height: 100%; object-fit: cover; }
    .icon { fill: currentColor; }`;

  // The drawings a device of `entities` can have, for a page that lets them be chosen (see the editor).
  static pictures(asked) {
    return MediaOverviewCardEditor.pictures(asked);
  }

  _t(key, vars) {
    return t(this._hass, this._config, { ov_title: "media", ov_none: "no_player" }[key] ?? key, vars);
  }

  _found() {
    return this._domain("media_player", (id) => !idleSession(this._hass, null, id));
  }

  // The full card reads the player, with its own options.
  _reader(conf) {
    const { hidden, name, ...rest } = conf;
    const config = { type: "custom:media-card", language: this._config.language, room_type: this._config.room_type, illustration_theme: this._config.illustration_theme, ...rest };
    const key = JSON.stringify(config);
    const readers = (this._readers ||= new Map());
    let card = readers.get(conf.entity);
    if (card?._ovKey !== key) {
      card = document.createElement("media-card");
      card.setConfig(config);
      card._ovKey = key;
      readers.set(conf.entity, card);
    }
    card._hass = this._hass;
    return card;
  }

  _item(conf) {
    const h = this._hass;
    const id = conf.entity;
    const card = this._reader(conf);
    const s = card._s(id);
    const na = offline(s);
    const active = isActive(s);
    const playing = isPlaying(s);
    const label = card._stateText(s);
    const kind = kindFor(h, card._config, id, s);
    const family = familyOf(h, card._config, id);
    const lit = s?.state === "playing" || (s?.state === "on" && kind !== "speaker");
    const art = active ? artOf(h, s) : "";
    // One that follows another in its group: the leader shows the track and its buttons.
    const leader = groupOf(s)[0];
    const follows = active && leader && leader !== id && !!h.states[leader];
    const track = active && s.attributes?.media_title ? card._rowSub(id, s) : "";
    const length = active && !follows ? duration(s) : null;
    const at = length ? position(s) : null;
    const button = (k, icon, more = {}) => ({ k, icon: svgIcon(ICONS[icon]), label: this._t(k === "on" || k === "off" ? "power" : k), ...more });
    const actions = [];
    if (!na && !follows) {
      if (isOff(s)) {
        if (has(s, F.TURN_ON)) actions.push(button("on", "power"));
      } else if (active) {
        if (has(s, F.PREVIOUS_TRACK)) actions.push(button("previous", "previous"));
        if (playing && has(s, F.PAUSE)) actions.push(button("pause", "pause", { on: true }));
        else if (playing && has(s, F.STOP)) actions.push(button("stop", "stop", { on: true }));
        else if (!playing && has(s, F.PLAY)) actions.push(button("play", "play"));
        if (has(s, F.NEXT_TRACK)) actions.push(button("next", "next"));
      } else if (s.state === "on" && has(s, F.TURN_OFF)) actions.push(button("off", "power", { on: true }));
      else if (has(s, F.PLAY)) actions.push(button("play", "play"));
    }
    // What has a screen has its remote, a tap away: in its full card.
    const rid = this._remoteOf(conf);
    if (rid && !offline(card._s(rid))) actions.push(button("remote", "remote"));
    return {
      id,
      conf,
      card,
      s,
      area: this._areaOf(id),
      fullName: nameOf(h, id),
      state: follows ? this._t("grouped", { names: nameOf(h, leader) }) : track || label,
      label,
      sub: track || card._subtitle(id, s) || this._areaOf(id)?.name || "",
      tone: TONES[iconClass(s?.state)],
      on: active || s?.state === "on",
      na,
      rank: na ? 0 : playing ? (follows ? 3 : 4) : active ? 2 : s.state === "on" ? 1 : 0,
      whole: playing && !follows,
      kindName: PICTURE_LABELS[family] || this._t(`picture_${family || kind}`),
      pic: art ? `<img src="${esc(art)}" alt="">` : (DEVICE_PICTURES[family] || PICTURES[kind])(lit, FINISH[this._dark() ? "dark" : "light"]),
      actions,
      // The bar goes on by itself between two updates (`_tick`): drawn again only for another track or another place in it.
      bar: length && at !== null ? { level: at / length, slide: has(s, F.SEEK) ? this._t("seek") : "", key: [length, s.attributes.media_position, s.attributes.media_position_updated_at, playing] } : null,
    };
  }

  // The remote of a player with a screen, unless told otherwise (`show_remote: false`, of the card or of the player).
  _remoteOf(conf) {
    const id = conf.entity;
    if ((conf.show_remote ?? this._config.show_remote) === false || kindFor(this._hass, conf, id, this._hass.states[id]) === "speaker") return null;
    return remoteOf(this._hass, id);
  }

  _summary(items) {
    const n = items.filter((x) => isPlaying(x.s)).length;
    const lead = items.find((x) => isPlaying(x.s)) || items[0];
    const cls = n ? "active" : items.some((x) => x.s?.state === "paused") ? "warn" : items.some((x) => !x.na && !isOff(x.s)) ? "ok" : "idle";
    const one = items.length === 1;
    return {
      icon: svgIcon(ICONS[one ? kindFor(this._hass, lead.card._config, lead.id, lead.s) : "speakers"]),
      status: n ? this._t("n_playing", { n }) : this._t("nothing_playing"),
      tone: TONES[cls],
      sub: this._t("players_count", { n: items.length }),
      all: this._leaders(items).length > 1 ? [{ k: "pause", bare: true, icon: svgIcon(ICONS.pause), label: this._t("ov_pause_all") }] : [],
      // The first one that plays stands in the header, in the colour of its source.
      lead: [lead.id, lead.s?.state],
    };
  }

  // What Pause all stops: a group is told once, by its leader.
  _leaders(items) {
    return items.filter((x) => x.actions.some((a) => a.k === "pause" || a.k === "stop"));
  }

  _scene(items) {
    if (!items.length) return "";
    const lead = items.find((x) => isPlaying(x.s)) || items[0];
    this._card.style.setProperty("--mc-accent", ACCENTS[platformOf(this._hass, lead.id)] || "var(--primary-color, #03a9f4)");
    return lead.card._scene(lead.id, lead.s);
  }

  _draw(items, sum) {
    super._draw(items, sum);
    fitScene(this.shadowRoot, ".banner :is(.title, .sub, .pill)", 0.55);
    clearInterval(this._clock);
    this._clock = this.isConnected && items.some((x) => x.bar && isPlaying(x.s)) ? setInterval(() => this._tick(), 1000) : null;
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._clock);
  }

  // The tracks go on; not under the finger that seeks.
  _tick() {
    if (this._busy || document.hidden) return;
    for (const x of this._items || []) {
      if (!x.bar || !isPlaying(x.s)) continue;
      const bar = this.shadowRoot.querySelector(`[data-id="${CSS.escape(x.id)}"] .bar`);
      const pct = (100 * position(x.s)) / duration(x.s);
      if (!bar) continue;
      bar.firstElementChild.style.width = `${pct.toFixed(1)}%`;
      if (x.bar.slide) bar.setAttribute("aria-valuenow", Math.round(pct));
    }
  }

  _act(x, k) {
    if (k === "remote") return this._unfold(this._opened === x.id ? null : x.id);
    this._call("media_player", SERVICES[k], { entity_id: x.id });
  }

  _all() {
    const items = this._leaders(this._items);
    for (const k of ["pause", "stop"]) {
      const ids = items.filter((x) => x.actions.some((a) => a.k === k)).map((x) => x.id);
      if (ids.length) this._call("media_player", SERVICES[k], { entity_id: ids });
    }
  }

  _level(x, level) {
    this._call("media_player", "media_seek", { entity_id: x.id, seek_position: Math.round(level * duration(x.s)) });
  }

  _full({ conf }) {
    const { name, ...rest } = conf;
    return { ...(this._remoteOf(conf) ? { show_remote: true } : {}), ...rest, ...(name ? { title: name } : {}) };
  }
}

const choice = (tr, values, prefix) => ({ select: { mode: "dropdown", options: values.map((value) => ({ value, label: tr(`${prefix}${value}`) })) } });

export const MediaOverviewCardEditor = ovEditor({
  card: MediaOverviewCard,
  domains: ["media_player"],
  options: ["picture"],
  choices: (card, _x, tr) =>
    PICTURE_NAMES.map((value) => ({
      option: "picture",
      value,
      label: PICTURE_LABELS[value] || tr(`picture_${value}`),
      art: (DEVICE_PICTURES[value] || PICTURES[value])(true, FINISH[card._dark() ? "dark" : "light"]),
    })),
  fields: (tr) => [
    { name: "title", selector: { text: {} } },
    { name: "area", selector: { area: {} } },
    { name: "sort", selector: choice(tr, ["config", "state", "name"], "ov_sort_") },
    { name: "columns", selector: { number: { min: 1, max: 4, mode: "slider" } } },
    { name: "illustration", selector: { boolean: {} } },
    { name: "illustration_theme", selector: choice(tr, ["auto", "day", "night"], "theme_") },
    { name: "room_type", selector: choice(tr, ["auto", "none", ...MC_ROOM_TYPES], "room_") },
    { name: "reduce_motion", selector: { boolean: {} } },
  ],
});
