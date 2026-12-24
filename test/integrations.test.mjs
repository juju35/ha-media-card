// Jellyfin and Alexa Media Player: what the cards add for them, rendered with the extra mock players
// (scripts/mock-states.mjs). No assertion depends on the time of day: the dates are relative to now.
import assert from "node:assert/strict";
import { test } from "node:test";
import { callWS, devices, extraEntities, extraStates, entities, states } from "../scripts/mock-states.mjs";
import { load } from "./load.mjs";

const mc = load();
const TV = "media_player.living_room_tv";
const WEB = "media_player.web_browser";
const ECHO = "media_player.kitchen_echo";
const GROUP = "media_player.everywhere";
const DND = "switch.kitchen_echo_do_not_disturb_switch";

const home = (patch = {}) => {
  const st = { ...states, ...extraStates };
  for (const [id, p] of Object.entries(patch)) st[id] = { ...st[id], ...p, attributes: { ...st[id]?.attributes, ...p.attributes } };
  return st;
};
const makeHass = (st = home(), extra = {}) => {
  const calls = [];
  return { calls, states: st, entities: { ...entities, ...extraEntities }, devices, language: "en", callService: (...a) => calls.push(JSON.parse(JSON.stringify(a))), callWS, ...extra };
};
const card = (config, hass = makeHass(), Card = mc.MediaCard) => {
  const c = new Card();
  c.setConfig({ collapsed: [], ...config });
  c.hass = hass;
  return c;
};
const html = (c) => c.shadowRoot.innerHTML;
const click = (c, dataset) => c._onClick({ composedPath: () => [{ dataset }], stopPropagation() {} });
const inMinutes = (m) => new Date(Date.now() + m * 60_000).toISOString();

test("Jellyfin: an episode shows its series and episode, the client app in the subtitle", () => {
  const h = html(card({ entity: TV }));
  assert.match(h, /<div class="track mt" title="The Lighthouse Keeper">The Lighthouse Keeper<\/div>/);
  assert.match(h, /<div class="artist mt">Harbor Tales · S2E5<\/div>/);
  assert.match(h, /<div class="sub" title="Jellyfin Android TV · Jellyfin">Jellyfin Android TV · Jellyfin<\/div>/);
});

test("Jellyfin: a film says so; with no artwork the session draws a TV", () => {
  const movie = home({ [TV]: { attributes: { media_content_type: "movie", media_series_title: undefined, media_season: undefined, media_episode: undefined, entity_picture: undefined } } });
  const h = html(card({ entity: TV }, makeHass(movie)));
  assert.match(h, /<div class="artist mt">Movie<\/div>/);
  assert.match(h, /class="pic-box/);
  assert.match(h, /class="pic" viewBox="0 0 [0-9 ]+"[^>]*>[\s\S]*screen/, "the drawn picture is the TV");
});

test("Jellyfin: idle sessions are left out of the stack, unless hide_idle_sessions is off", () => {
  const ids = (c) => [...html(c).matchAll(/data-action="show_player" data-target="([^"]+)"/g)].map((m) => m[1]);
  const players = [ECHO, TV, WEB];
  assert.deepEqual(ids(card({ players })), [ECHO, TV]);
  assert.match(html(card({ players })), /1 more: Web browser/);
  assert.deepEqual(ids(card({ players, hide_idle_sessions: false })), [ECHO, TV, WEB]);
  // Every listed player idle: they are shown anyway rather than an empty card.
  assert.doesNotMatch(html(card({ players: [WEB, TV] }, makeHass(home({ [TV]: { state: "idle" } })))), /No media player found/);
});

test("Jellyfin: idle sessions are left out of the rooms too", () => {
  const h = html(card({ entity: TV, entities: [WEB, ECHO] }));
  assert.doesNotMatch(h, /Web browser/);
  assert.match(h, /Kitchen Echo/);
  assert.match(html(card({ entity: TV, entities: [WEB, ECHO], hide_idle_sessions: false })), /Web browser/);
});

test("Alexa: last called badge, next alarm and timer, do-not-disturb switch", () => {
  const h = html(card({ entity: ECHO }));
  assert.match(h, /<span class="tag">Last called<\/span>/);
  assert.match(h, /title="Alarm [^"]+"/);
  assert.match(h, /title="Timer [^"]+"/);
  assert.doesNotMatch(h, /title="Reminder/, "an unavailable sensor is not shown");
  assert.match(h, /data-action="dnd" data-target="switch\.kitchen_echo_do_not_disturb_switch"/);
  assert.doesNotMatch(h, /data-action="dnd"[^>]*aria-pressed="true"/);
  const on = html(card({ entity: ECHO }, makeHass(home({ [DND]: { state: "on" } }))));
  assert.match(on, /data-action="dnd"[^>]*aria-pressed="true"/);
  const quiet = html(card({ entity: ECHO }, makeHass(home({ [ECHO]: { attributes: { last_called: false } } }))));
  assert.doesNotMatch(quiet, /Last called/);
});

test("Alexa: the Echo's entities are found once per registry, their states read at each render", () => {
  const hass = makeHass();
  const { [DND]: _gone, ...without } = hass.states;
  const c = card({ entity: ECHO }, { ...hass, states: without });
  assert.doesNotMatch(html(c), /data-action="dnd"/, "no switch state: no button");
  // Same registry, the switch's state comes in: the button shows.
  c.hass = { ...hass, states: { ...without, [DND]: hass.states[DND] } };
  assert.match(html(c), /data-action="dnd"/);
  // A new registry without the switch: looked up again, the button goes.
  const { [DND]: _e, ...entities } = hass.entities;
  c.hass = { ...hass, entities };
  assert.doesNotMatch(html(c), /data-action="dnd"/);
});

test("Alexa: the do-not-disturb button toggles the Echo's switch", () => {
  const hass = makeHass();
  const c = card({ entity: ECHO }, hass);
  click(c, { action: "dnd", target: DND });
  assert.deepEqual(hass.calls, [["switch", "toggle", { entity_id: DND }]]);
});

test("Alexa: the next timer shows the time today, the day otherwise", () => {
  const c = card({ entity: ECHO });
  const today = new Date(Date.now());
  today.setHours(23, 59, 0, 0);
  const later = c._when(today.toISOString());
  assert.ok(later && !/[A-Za-z]{2,}/.test(later.replace(/[AP]M/i, "")), `today: the time only (${later})`);
  const nextWeek = c._when(new Date(Date.now() + 3 * 86_400_000).toISOString());
  assert.match(nextWeek, /[A-Za-z]{2,}/, "another day: with the day");
  assert.equal(c._when("unavailable"), "");
  assert.match(html(card({ entity: ECHO }, makeHass(home({ "sensor.kitchen_echo_next_timer": { state: inMinutes(5) } })))), /title="Timer [^"]+"/);
});

test("Alexa: the speaker group is shown as one, with no join button", () => {
  const h = html(card({ entity: GROUP }));
  assert.match(h, /<div class="sub" title="Speaker group">Speaker group<\/div>/);
  assert.doesNotMatch(h, /data-action="join"/);
});

test("Alexa: the mini card has the compact row; the stack too", () => {
  const mini = html(card({ entity: ECHO }, makeHass(), mc.MediaMiniCard));
  assert.match(mini, /class="alexa compact"/);
  assert.match(mini, /data-action="dnd"/);
  assert.doesNotMatch(mini, /<span>Alarm<\/span>/, "compact: the icon stands for the label");
  assert.match(html(card({ players: [ECHO, TV] })), /class="alexa compact"/);
});

test("Alexa: favorites take Alexa content types (Amazon Music, TuneIn, a voice command)", () => {
  const hass = makeHass();
  const favorites = [
    { name: "Jazz", media_content_id: "jazz playlist", media_content_type: "AMAZON_MUSIC" },
    { name: "News", media_content_id: "play the news", media_content_type: "custom" },
  ];
  const c = card({ entity: ECHO, favorites }, hass);
  assert.match(html(c), /Jazz/);
  assert.match(html(c), /News/);
});

test("other integrations: no Alexa row, no Jellyfin line", () => {
  const h = html(card({ entity: "media_player.living_room" }));
  assert.doesNotMatch(h, /class="alexa/);
  assert.match(h, /<div class="artist mt">The Neon Drifters<\/div>/);
});

const ATV = "media_player.family_room_apple_tv";
const HOMEPOD = "media_player.study_homepod";
const REMOTE = "remote.family_room_apple_tv";

test("Apple TV: the app in the subtitle, the episode, its apps as sources, a drawn box with no artwork", () => {
  const h = html(card({ entity: ATV }));
  assert.match(h, /<div class="sub" title="TV">TV<\/div>/);
  assert.match(h, /<div class="artist mt">Northern Lights · S1E4<\/div>/);
  assert.match(h, /Arcade/);
  assert.match(h, /M30 72L42 62H110L98 72z/, "the drawn streaming box");
  assert.match(h, /M64 22L80 30L64 38z/, "a video plays: the small screen with its play triangle");
  assert.doesNotMatch(h, /data-action="join"/, "no grouping in apple_tv");
});

test("Apple TV: the remote only with show_remote, and its keys send remote.send_command", () => {
  assert.doesNotMatch(html(card({ entity: ATV })), /data-action="remote"/);
  const hass = makeHass();
  const c = card({ entity: ATV, show_remote: true }, hass);
  const keys = [...html(c).matchAll(/data-action="remote" data-target="remote\.family_room_apple_tv" data-value="([a-z_]+)"/g)].map((m) => m[1]);
  assert.deepEqual(keys, ["up", "left", "select", "right", "down", "menu", "home", "play_pause"]);
  click(c, { action: "remote", target: REMOTE, value: "select" });
  assert.deepEqual(hass.calls, [["remote", "send_command", { entity_id: REMOTE, command: "select" }]]);
  // Not an Apple TV: no remote section even with the option.
  assert.doesNotMatch(html(card({ entity: ECHO, show_remote: true })), /data-action="remote"/);
});

test("Apple TV mini card: a remote button opens the remote in a popup that stays open while its keys are pressed", () => {
  const mini = (config, hass) => card(config, hass, mc.MediaMiniCard);
  assert.doesNotMatch(html(mini({ entity: ATV })), /data-action="open_remote"/, "only with show_remote");
  assert.doesNotMatch(html(mini({ entity: ECHO, show_remote: true })), /data-action="open_remote"/, "only an Apple TV");
  const hass = makeHass();
  const c = mini({ entity: ATV, show_remote: true }, hass);
  assert.match(html(c), /data-action="open_remote" data-target="remote\.family_room_apple_tv"/);
  assert.doesNotMatch(html(c), /data-action="remote"/, "no keys before the popup opens");
  click(c, { action: "open_remote", target: REMOTE });
  const h = html(c);
  assert.match(h, /<ha-card class="dialog-open remote-open">/);
  assert.match(h, /role="dialog"/);
  const keys = [...h.matchAll(/data-action="remote" data-target="remote\.family_room_apple_tv" data-value="([a-z_]+)"/g)].map((m) => m[1]);
  assert.deepEqual(keys, ["up", "left", "select", "right", "down", "menu", "home", "play_pause"]);
  click(c, { action: "remote", target: REMOTE, value: "up" });
  click(c, { action: "remote", target: REMOTE, value: "select" });
  assert.deepEqual(hass.calls, [
    ["remote", "send_command", { entity_id: REMOTE, command: "up" }],
    ["remote", "send_command", { entity_id: REMOTE, command: "select" }],
  ]);
  assert.match(html(c), /role="dialog"/, "still open after the keys");
  click(c, { action: "confirm_cancel" });
  assert.doesNotMatch(html(c), /role="dialog"/, "closed by its cross");
});

test("HomePod: a speaker, with its drawn mesh speaker and no join button", () => {
  const h = html(card({ entity: HOMEPOD }));
  assert.match(h, /class="pic-box/);
  assert.match(h, /<rect x="38" y="12" width="64" height="98" rx="28"/);
  assert.doesNotMatch(h, /data-action="join"/);
});

test("device pictures: model → family, tolerant, by maker", () => {
  const pf = mc.pictureFamily;
  const cases = [
    ["Echo (Gen2)", "Amazon", "echo"],
    ["Echo Plus (Gen1)", "Amazon", "echo"],
    ["Echo (Gen4)", "Amazon", "echo_dot"],
    ["Echo Studio", "Amazon", "echo_studio"],
    ["Echo Dot (Gen5)", "Amazon", "echo_dot"],
    ["Echo Dot (5th Gen)", "Amazon", "echo_dot"],
    ["echo dot clock (gen4)", "Amazon", "echo_dot"],
    ["Echo Dot (Gen3)", "Amazon", "echo_dot_puck"],
    ["Echo Dot (2nd Gen)", "Amazon", "echo_dot_puck"],
    ["Echo Pop", "Amazon", "echo_pop"],
    ["Echo Show 5 (Gen2)", "Amazon", "echo_show_small"],
    ["Echo Show 8 (Gen3)", "Amazon", "echo_show_small"],
    ["Echo Spot (Gen2)", "Amazon", "echo_show_small"],
    ["Echo Show 10 (Gen3)", "Amazon", "echo_show"],
    ["Echo Show 15 (Gen1)", "Amazon", "echo_show"],
    ["HomePod", "Apple", "homepod"],
    ["HomePod (gen 2)", "Apple", "homepod"],
    ["HomePod Mini", "Apple", "homepod_mini"],
    ["homepod mini", "Apple", "homepod_mini"],
    ["Apple TV 4K (gen 3)", "Apple", "streaming_box"],
    ["Apple TV 4", "Apple", "streaming_box"],
    ["Google Home Mini", "Google Inc.", "nest_mini"],
    ["Google Nest Mini", "Google Inc.", "nest_mini"],
    ["Nest Mini", "Google", "nest_mini"],
    ["MIBOX3", "Xiaomi", "streaming_box"],
    ["MIBOX3 (Android TV)", "Xiaomi", "streaming_box"],
    ["Mi Box S", "Xiaomi", "streaming_box"],
    ["RX-V481", "Yamaha Corporation", "receiver"],
  ];
  for (const [model, maker, family] of cases) assert.equal(pf(model, maker), family, model);
  assert.equal(pf("Echo Auto", "Amazon"), "", "not a speaker of these families");
  assert.equal(pf("Echo Buds (Gen2)", "Amazon"), "");
  assert.equal(pf("Speaker Group", "Amazon"), "");
  assert.equal(pf("AirPort Express (gen 2)", "Apple"), "");
  assert.equal(pf("HomePod", "Sonos"), "", "another manufacturer");
  for (const [model, maker] of [["Google Home", "Google Inc."], ["Google Cast Group", "Google Inc."], ["Nest Hub", "Google Inc."], ["MiTV-AXSO0", "Xiaomi"], ["WX-021", "Yamaha Corporation"], ["MIBOX3", ""]])
    assert.equal(pf(model, maker), "", model);
  assert.equal(pf("Echo Pop", "", "alexa_media"), "echo_pop", "no manufacturer: the integration decides");
  assert.equal(pf("Echo Pop", "", "sonos"), "");
  assert.equal(pf("", "Amazon"), "");
  for (const draw of Object.values(mc.DEVICE_PICTURES)) {
    const on = draw(true, ["#fff", "#ccc", "#999"]);
    assert.match(on, /^<svg class="pic"/);
    assert.match(on, /class="glow"/, "the lights pulse while playing");
    assert.doesNotMatch(draw(false, ["#fff", "#ccc", "#999"]), /class="glow"/, "still when not playing");
    assert.doesNotMatch(on, /<text|Amazon|Apple|Echo|HomePod|Google|Nest|Xiaomi/i, "no brand, logo or name in the drawing");
  }
});

test("device pictures: shown for the matching devices only, generic picture otherwise", () => {
  const noArt = (id) => home({ [id]: { attributes: { entity_picture: undefined } } });
  assert.match(html(card({ entity: ECHO }, makeHass(noArt(ECHO)))), /M33 96a42 42 0 1 1 74 0z/, "Echo Dot (5th Gen): the sphere");
  const generic = html(card({ entity: "media_player.bathroom" }));
  assert.match(generic, /<rect x="40" y="6" width="60" height="104" rx="14"/, "a player with no known device keeps the generic speaker");
});

// What tells the pictures apart, in the banner as in the artwork's place.
const DRAWN = { speaker: /width="60" height="104" rx="14"/, box: /M30 72L42 62H110L98 72z/, pebble: /cx="70" cy="75" rx="53" ry="27"/, sphere: /M33 96a42 42 0 1 1 74 0z/ };
const BATH = "media_player.bathroom";
const BOX = "media_player.guest_room_tv_box";
const NEST = "media_player.demo_nest_mini";
const ICON = { tv: "M21,17H3V5H21", receiver: "M3,7H21A1,1" };

test("device pictures: a Mi Box, a Nest Mini and a MusicCast receiver are recognized", () => {
  for (const Card of [mc.MediaCard, mc.MediaMiniCard]) {
    const box = html(card({ entity: BOX }, makeHass(), Card));
    assert.equal(box.match(new RegExp(DRAWN.box, "g")).length, 2, "banner and artwork, although its device_class is tv");
    assert.ok(box.includes(ICON.tv));
    assert.equal(html(card({ entity: NEST }, makeHass(), Card)).match(new RegExp(DRAWN.pebble, "g")).length, 2);
  }
  const amp = (attributes) => {
    const hass = makeHass(home({ [BATH]: { attributes: { device_class: undefined, ...attributes } } }));
    hass.devices = { ...devices, amp: { id: "amp", manufacturer: "Yamaha Corporation", model: "RX-V481" } };
    hass.entities = { ...hass.entities, [BATH]: { entity_id: BATH, platform: "yamaha_musiccast", device_id: "amp" } };
    return html(card({ entity: BATH }, hass));
  };
  assert.ok(amp({}).includes(ICON.receiver), "no device_class: the model tells");
  assert.doesNotMatch(amp({}), DRAWN.speaker);
  assert.match(amp({ device_class: "speaker" }), DRAWN.speaker, "a device_class set by the user stays");
});

test("picture: forces the picture and the icon of the card's player, over its model and device_class", () => {
  for (const Card of [mc.MediaCard, mc.MediaMiniCard]) {
    const h = html(card({ entity: BATH, picture: "receiver" }, makeHass(), Card));
    assert.ok(h.includes(ICON.receiver));
    assert.doesNotMatch(h, DRAWN.speaker);
    assert.match(html(card({ entity: ECHO, picture: "nest_mini" }, makeHass(home({ [ECHO]: { attributes: { entity_picture: undefined } } })), Card)), DRAWN.pebble);
    assert.doesNotMatch(html(card({ entity: BOX, picture: "tv" }, makeHass(), Card)), DRAWN.box, "back to the TV");
  }
  assert.match(html(card({ players: [BATH], picture: "streaming_box" })), DRAWN.box, "a single entry in players");
  for (const name of mc.PICTURE_NAMES) assert.match(html(card({ entity: BATH, picture: name })), /class="mc-dev"/, name);
});

test("picture: auto, an unknown name or markup keeps the automatic picture", () => {
  const auto = html(card({ entity: NEST })).replace(/mc\d+-/g, "");
  for (const picture of ["auto", "toaster", "constructor", "__proto__", '"><img src=x onerror=alert(1)>', 3, ["tv"], {}])
    assert.equal(html(card({ entity: NEST, picture })).replace(/mc\d+-/g, ""), auto, String(picture));
  for (const pictures of [null, "tv", ["tv"], { [NEST]: "toaster" }]) assert.equal(html(card({ entity: NEST, pictures })).replace(/mc\d+-/g, ""), auto);
});

test("pictures: by entity, for stacked players and rooms; picture is for the card's own player only", () => {
  const players = [BATH, NEST];
  assert.match(html(card({ players, pictures: { [BATH]: "streaming_box" } })), DRAWN.box);
  assert.doesNotMatch(html(card({ players, picture: "streaming_box" })), DRAWN.box, "picture alone does not repaint every player");
  assert.match(html(card({ entity: BATH, picture: "echo_dot", pictures: { [BATH]: "streaming_box" } })), DRAWN.box, "pictures wins");
  assert.match(html(card({ entity: BATH, picture: "echo_dot", pictures: { [BATH]: "auto" } })), DRAWN.speaker);
  const c = card({ entity: BATH, entities: [NEST], picture: "echo_dot" });
  assert.match(html(c), DRAWN.sphere);
  click(c, { action: "show_player", target: NEST });
  assert.match(html(c), DRAWN.pebble, "another room keeps its own picture");
});

test("pictures: the icon of a room, the lines of the mini card, and the group icon kept in the header", () => {
  const icon = (h) => h.match(/class="room-icon[^>]*>[\s\S]*?<\/svg>/g).join("");
  const rooms = { entity: BATH, entities: [NEST] };
  assert.ok(!icon(html(card(rooms))).includes(ICON.tv));
  assert.ok(icon(html(card({ ...rooms, pictures: { [NEST]: "tv" } }))).includes(ICON.tv));
  const lines = (config) => html(card({ players: [BATH, NEST], ...config }, makeHass(), mc.MediaMiniCard)).split('class="prow"').slice(1);
  assert.match(lines({})[0], DRAWN.speaker);
  const [first, second] = lines({ pictures: { [BATH]: "streaming_box" } });
  assert.match(first, DRAWN.box);
  assert.match(second, DRAWN.pebble, "the other line keeps its own");
  const header = html(card({ entity: "media_player.living_room", picture: "receiver" })).match(/class="type-icon[^>]*>[\s\S]*?<\/svg>/)[0];
  assert.ok(!header.includes(ICON.receiver) && header.includes("M14,10A3,3"), "grouped: the group icon");
});

test("HomePod mini: seen from slightly above in the full card (+ and − on its top), straight on in the mini card", () => {
  const draw = mc.DEVICE_PICTURES.homepod_mini;
  const f = ["#fff", "#ccc", "#999"];
  const above = draw(true, f);
  const front = draw(true, f, true);
  assert.match(above, /<ellipse class="glow" cx="70" cy="30"/, "the glowing top surface");
  assert.match(above, /stroke="#fff"/, "the + and − marks");
  assert.doesNotMatch(front, /stroke="#fff"/);
  assert.match(front, /<rect class="glow"/, "front: the top light as a line");
  assert.match(draw(true, f), /#9b6dff/, "violet while playing");
  assert.equal(mc.DEVICE_PICTURES.echo(true, f).includes("#22c3e6"), true, "cyan ring");
});

const PTV = "media_player.bedroom_philips_tv";
const PREMOTE = "remote.bedroom_philips_tv_remote";
const pmini = (config, hass = makeHass()) => card(config, hass, mc.MediaMiniCard);

test("Philips TV: recording tag, Ambilight, Ambilight + Hue and screen buttons that toggle their entity", () => {
  const hass = makeHass();
  const c = card({ entity: PTV }, hass);
  const h = html(c);
  assert.match(h, /class="philips"/);
  assert.match(h, /<span class="tag rec">Recording<\/span>/);
  assert.doesNotMatch(h, /New recording/, "no new recording: no tag");
  assert.match(h, /data-action="toggle_extra" data-target="light\.bedroom_philips_tv_ambilight" title="Ambilight" aria-label="Ambilight" aria-pressed="true"/);
  assert.match(h, /data-action="toggle_extra" data-target="switch\.bedroom_philips_tv_ambilight_hue" title="Ambilight \+ Hue"/);
  // The screen is on: its (screen off) button is not lit.
  assert.match(h, /data-action="toggle_extra" data-target="switch\.bedroom_philips_tv_screen_state" title="Screen on or off" aria-label="Screen on or off">/);
  click(c, { action: "toggle_extra", target: "light.bedroom_philips_tv_ambilight" });
  click(c, { action: "toggle_extra", target: "switch.bedroom_philips_tv_screen_state" });
  assert.deepEqual(hass.calls, [
    ["light", "toggle", { entity_id: "light.bedroom_philips_tv_ambilight" }],
    ["switch", "toggle", { entity_id: "switch.bedroom_philips_tv_screen_state" }],
  ]);
  assert.match(html(pmini({ entity: PTV })), /class="philips compact"/);
});

test("Philips TV: the buttons go while the TV is off, an Echo or Apple TV gets no Philips row", () => {
  const off = card({ entity: PTV }, makeHass(home({ [PTV]: { state: "off" }, "binary_sensor.bedroom_philips_tv_recording_ongoing": { state: "off" } })));
  assert.doesNotMatch(html(off), /class="philips/);
  assert.doesNotMatch(html(card({ entity: ECHO })), /class="philips/);
  assert.doesNotMatch(html(card({ entity: ATV })), /class="philips/);
});

test("Philips TV: the remote keys are sent as JointSpace keys", () => {
  const hass = makeHass();
  const c = card({ entity: PTV, show_remote: true }, hass);
  const keys = [...html(c).matchAll(/data-action="remote" data-target="remote\.bedroom_philips_tv_remote" data-value="([a-z_]+)"/g)].map((m) => m[1]);
  assert.deepEqual(keys, ["up", "left", "select", "right", "down", "menu", "home", "play_pause"]);
  for (const k of ["up", "select", "menu", "home", "play_pause"]) click(c, { action: "remote", target: PREMOTE, value: k });
  assert.deepEqual(
    hass.calls.map((x) => x[2].command),
    ["CursorUp", "Confirm", "Back", "Home", "PlayPause"],
  );
  // Mini card: the popup sends them the same way.
  const m = pmini({ entity: PTV, show_remote: true });
  assert.match(html(m), /data-action="open_remote" data-target="remote\.bedroom_philips_tv_remote"/);
});

test("Android TV Remote: show_remote sends Android key codes to the device's remote (#44)", () => {
  const AND = "media_player.den_google_tv";
  const AREM = "remote.den_google_tv";
  const st = { ...home(), [AND]: { entity_id: AND, state: "on", attributes: { friendly_name: "Den Google TV", device_class: "tv", supported_features: 21437 } }, [AREM]: { entity_id: AREM, state: "on", attributes: { friendly_name: "Den Google TV" } } };
  const hass = makeHass(st);
  hass.entities = { ...hass.entities, [AND]: { entity_id: AND, platform: "androidtv_remote", device_id: "dev_den_tv" }, [AREM]: { entity_id: AREM, platform: "androidtv_remote", device_id: "dev_den_tv" } };
  assert.doesNotMatch(html(card({ entity: AND }, hass)), /data-action="remote"/);
  const c = card({ entity: AND, show_remote: true }, hass);
  const keys = [...html(c).matchAll(/data-action="remote" data-target="remote\.den_google_tv" data-value="([a-z_]+)"/g)].map((m) => m[1]);
  assert.deepEqual(keys, ["up", "left", "select", "right", "down", "menu", "home", "play_pause"]);
  for (const k of keys) click(c, { action: "remote", target: AREM, value: k });
  assert.deepEqual(
    hass.calls.map((x) => [x[0], x[1], x[2].entity_id, x[2].command]),
    ["DPAD_UP", "DPAD_LEFT", "DPAD_CENTER", "DPAD_RIGHT", "DPAD_DOWN", "BACK", "HOME", "MEDIA_PLAY_PAUSE"].map((k) => ["remote", "send_command", AREM, k]),
  );
  // Mini card: the remote button opens the popup, whose keys send the same codes.
  hass.calls.length = 0;
  const m = card({ entity: AND, show_remote: true }, hass, mc.MediaMiniCard);
  assert.match(html(m), /data-action="open_remote" data-target="remote\.den_google_tv"/);
  click(m, { action: "open_remote", target: AREM });
  assert.match(html(m), /data-action="remote" data-target="remote\.den_google_tv" data-value="select"/);
  click(m, { action: "remote", target: AREM, value: "menu" });
  assert.deepEqual(hass.calls, [["remote", "send_command", { entity_id: AREM, command: "BACK" }]]);
});
