// The overview in a real page: which devices and in which order, its header, its buttons, the unfolded card, no redraw
// for nothing, a single device, and the editor. Needs Chromium (`npx playwright install chromium`).
import assert from "node:assert/strict";
import { after, test } from "node:test";
import { source } from "./source.mjs";

let browser = null;
try {
  const { chromium } = await import("playwright");
  browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
} catch {}
after(() => browser?.close());

const TAG = "media-overview-card";
const state = (id, value, name, attributes = {}, min = 60) => {
  const at = new Date(Date.now() - min * 60000).toISOString();
  return [id, { entity_id: id, state: value, attributes: { friendly_name: name, ...attributes }, last_changed: at, last_updated: at }];
};
const PLAYS = { supported_features: 16384 + 1 + 2 + 16 + 32 };
const STATES = [
  state("media_player.lounge", "playing", "Lounge", { ...PLAYS, media_title: "Night drive", media_artist: "The Lights", media_duration: 200, media_position: 50, media_position_updated_at: new Date().toISOString() }),
  state("media_player.kitchen", "playing", "Kitchen", { ...PLAYS, media_title: "Morning news" }),
  state("media_player.tv", "off", "TV", { device_class: "tv", supported_features: 128 }),
];
const ENTITIES = { "media_player.lounge": ["living"], "media_player.kitchen": ["hall"], "media_player.tv": ["living"] };
const home = () => ({
  states: Object.fromEntries(STATES),
  entities: Object.fromEntries(Object.entries(ENTITIES).map(([id, [area, device]]) => [id, { entity_id: id, area_id: area, device_id: device ?? id, platform: "test" }])),
  devices: {},
  areas: { living: { area_id: "living", name: "Living room" }, hall: { area_id: "hall", name: "Hall" } },
  language: "en",
  locale: { language: "en" },
  themes: { darkMode: false },
  config: { unit_system: { temperature: "°C" } },
});

const live = (name, tag, config, run) =>
  test(name, { skip: !browser && "no Chromium" }, async () => {
    const page = await browser.newPage({ viewport: { width: 1000, height: 1600 } });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setContent('<div id="root" style="width: 440px"></div>');
    await page.evaluate(() => customElements.define("ha-card", class extends HTMLElement {
      constructor() {
        super();
        this.attachShadow({ mode: "open" }).innerHTML = "<style>:host { display: block }</style><slot></slot>";
      }
    }));
    await page.addScriptTag({ content: source });
    await page.evaluate(([t, c, hass]) => {
      Object.assign(window, { calls: [], sent: [] });
      Object.assign(hass, { callService: async (...a) => void window.calls.push(a), callWS: async () => ({}), callApi: async () => [] });
      const el = document.createElement(t);
      window.el = el;
      el.addEventListener("config-changed", (ev) => window.sent.push(ev.detail.config));
      el.setConfig({ type: `custom:${t}`, ...c });
      document.querySelector("#root").append(el);
      el.hass = hass;
    }, [tag, config, home()]);
    try {
      await run(page);
      assert.deepEqual(errors, []);
    } finally {
      await page.close();
    }
  });
const ids = (page) => page.evaluate(() => window.el._items.map((x) => x.id));
const calls = (page) => page.evaluate(() => window.calls.splice(0));

live("the devices found, what is active first, an illustrated header unless told otherwise", TAG, {}, async (page) => {
  assert.deepEqual(await ids(page), ["media_player.kitchen", "media_player.lounge", "media_player.tv"]);
  assert.equal(await page.locator(".banner").count(), 1);
  assert.equal(await page.locator(".tile").count(), 3);
  assert.equal(await page.locator(".pill").first().innerText(), "2 playing");
});

live("the order of the list, names of their own, hidden and unknown ones left out", TAG, { illustration: false, entities: [{ entity: "media_player.tv", name: "Mine <b>", picture: "tv" }, "media_player.nowhere", { entity: "media_player.kitchen", hidden: true }, "media_player.lounge"] }, async (page) => {
  assert.deepEqual(await ids(page), ["media_player.tv", "media_player.lounge"]);
  assert.equal(await page.locator(".banner").count(), 0);
  assert.equal(await page.locator(".txt b").first().innerText(), "Mine <b>");
});

live("its buttons act without unfolding anything", TAG, { illustration: false }, async (page) => {
  const button = (id, act) => page.locator(`.tile[data-id="${id}"] [data-act="${act}"]`);
  await button("media_player.lounge", "next").click();
  assert.deepEqual(await calls(page), [["media_player", "media_next_track", { entity_id: "media_player.lounge" }]]);
  await button("media_player.tv", "on").click();
  assert.deepEqual(await calls(page), [["media_player", "turn_on", { entity_id: "media_player.tv" }]]);
  await page.locator('.plain [data-act="pause"]').click();
  assert.deepEqual(await calls(page), [["media_player", "media_pause", { entity_id: ["media_player.kitchen", "media_player.lounge"] }]]);
  // The track goes on between two updates, and is sought once the bar is released.
  const width = () => page.locator('.tile[data-id="media_player.lounge"] .bar i').evaluate((i) => i.getBoundingClientRect().width);
  const before = await width();
  await page.waitForTimeout(2300);
  assert.ok((await width()) > before);
  const bar = await page.locator('.tile[data-id="media_player.lounge"] .bar').boundingBox();
  await page.mouse.move(bar.x + bar.width * 0.3, bar.y + 4);
  await page.mouse.down();
  await page.mouse.move(bar.x + bar.width * 0.75, bar.y + 4, { steps: 5 });
  assert.deepEqual(await calls(page), []);
  await page.mouse.up();
  assert.deepEqual(await calls(page), [["media_player", "media_seek", { entity_id: "media_player.lounge", seek_position: 150 }]]);
  assert.equal(await page.locator(".ovpanel").count(), 0);
});

live("a tap unfolds the full card, kept through the updates; the cross, Escape or a click elsewhere folds it back", TAG, {}, async (page) => {
  const hit = page.locator(".tile .hit").nth(1);
  await hit.click();
  const kept = await page.evaluate(() => {
    const card = window.el.shadowRoot.querySelector(".ovpanel > *");
    window.el.hass = { ...window.el.hass };
    return card === window.el.shadowRoot.querySelector(".ovpanel > *") && card.localName;
  });
  assert.equal(kept, "media-card");
  await page.locator(".ovclose").click();
  assert.equal(await page.locator(".ovpanel").count(), 0);
  await hit.press("Enter");
  assert.equal(await page.locator(".ovpanel").count(), 1);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".ovpanel").count(), 0);
  await hit.click();
  await page.mouse.click(900, 1500);
  assert.equal(await page.locator(".ovpanel").count(), 0);
});

live("nothing is drawn again when nothing shown has changed", TAG, {}, async (page) => {
  const drawn = await page.evaluate(() => {
    let n = 0;
    const draw = window.el._draw;
    window.el._draw = (...a) => {
      n++;
      return draw.apply(window.el, a);
    };
    for (let i = 0; i < 5; i++) window.el.hass = { ...window.el.hass };
    return n;
  });
  assert.equal(drawn, 0);
});

live("a single device is the card itself, unfolded under its own header", TAG, { entities: ["media_player.tv"] }, async (page) => {
  assert.equal(await page.locator(".tile").count(), 0);
  assert.equal(await page.locator(".title").first().innerText(), "TV");
  await page.locator(".hit").click({ position: { x: 20, y: 20 } });
  assert.equal(await page.locator(".ovpanel").count(), 1);
});

live("none: says so", TAG, { area: "nowhere" }, async (page) => {
  assert.equal(await page.locator(".none").innerText(), "No media player found.");
});

live("the editor: another picture, the order, hidden, then automatic again", `${TAG}-editor`, {}, async (page) => {
  const last = () => page.evaluate(() => window.sent.at(-1).entities);
  assert.equal(await page.locator(".txt b").first().innerText(), STATES.find(([id]) => id === ["media_player.kitchen", "media_player.lounge", "media_player.tv"][0])[1].attributes.friendly_name);
  await page.locator('[data-act="pick"]').first().click();
  await page.locator('[data-value="receiver"]').first().click();
  assert.deepEqual((await last())[0], { entity: ["media_player.kitchen", "media_player.lounge", "media_player.tv"][0], picture: "receiver" });
  await page.locator(".grip").first().press("ArrowDown");
  assert.equal((await last())[1].entity, ["media_player.kitchen", "media_player.lounge", "media_player.tv"][0]);
  await page.locator('[data-act="eye"]').first().click();
  assert.equal((await last())[0].hidden, true);
  await page.locator(".reset").click();
  assert.equal(await last(), undefined);
});

live("a tile near the end of the page unfolds under its row: the page never goes up, nor when it is folded back", TAG, {}, async (page) => {
  await page.setViewportSize({ width: 1000, height: 420 });
  await page.evaluate(() => {
    // As in Safari, nothing keeps in place what is on screen.
    document.documentElement.style.overflowAnchor = "none";
    for (const where of ["afterbegin", "beforeend"]) document.body.insertAdjacentHTML(where, '<div style="height: 900px"></div>');
  });
  const id = await page.locator(".tile").last().getAttribute("data-id");
  const tile = page.locator(`.tile[data-id="${id}"]`);
  const at = () => page.evaluate((id) => {
    const root = window.el.shadowRoot;
    const of = (n) => n?.getBoundingClientRect();
    return { y: Math.round(window.scrollY), tile: of(root.querySelector(`.tile[data-id="${id}"]`)).bottom, panel: of(root.querySelector(".ovpanel"))?.top };
  }, id);
  await page.evaluate((id) => {
    const box = window.el.shadowRoot.querySelector(`.tile[data-id="${id}"]`).getBoundingClientRect();
    window.scrollTo(0, window.scrollY + box.bottom - 300);
  }, id);
  const before = await at();
  await tile.locator(".hit").click({ position: { x: 90, y: 6 } });
  await page.waitForTimeout(700);
  const open = await at();
  assert.ok(open.y >= before.y, `${before.y} -> ${open.y}`);
  assert.ok(open.panel >= open.tile && open.panel - open.tile < 40, JSON.stringify(open));
  await tile.locator(".hit").click({ position: { x: 90, y: 6 } });
  await page.waitForTimeout(100);
  const folded = await at();
  assert.equal(folded.panel, undefined);
  assert.equal(folded.y, open.y);
  assert.ok(Math.abs(folded.tile - open.tile) < 1);
});

live("a device that changes keeps its place under the finger, then takes its own", TAG, {}, async (page) => {
  const places = await page.evaluate(() => {
    const order = () => window.el._items.map((x) => x.id).join();
    const change = (patch) => {
      const { hass } = window.el;
      window.el.hass = { ...hass, states: { ...hass.states, "media_player.kitchen": { ...hass.states["media_player.kitchen"], ...patch } } };
    };
    const before = order();
    window.el.shadowRoot.querySelector("ha-card").dispatchEvent(new Event("pointermove", { bubbles: true, composed: true }));
    change({ state: "off" });
    const held = order();
    window.el._settled = 0;
    window.el.hass = { ...window.el.hass };
    return { before, held, after: order() };
  });
  assert.equal(places.held, places.before);
  assert.notEqual(places.after, places.before);
});

live("the editor configures the card it draws with once, not at each update", `${TAG}-editor`, {}, async (page) => {
  const times = await page.evaluate(() => {
    let n = 0;
    const probe = window.el._card;
    const set = probe.setConfig;
    probe.setConfig = (...a) => {
      n++;
      return set.apply(probe, a);
    };
    for (let i = 0; i < 5; i++) window.el.hass = { ...window.el._hass };
    return n;
  });
  assert.equal(times, 0);
});

live("an Apple TV has its remote on its tile and in its full card, off too; a HomePod has none", TAG, { illustration: false }, async (page) => {
  const seen = await page.evaluate(async () => {
    const h = window.el.hass;
    const states = { ...h.states };
    const entities = { ...h.entities };
    const add = (id, state, name, device_id, attributes = {}) => {
      states[id] = { entity_id: id, state, attributes: { friendly_name: name, ...attributes }, last_changed: new Date().toISOString() };
      entities[id] = { entity_id: id, platform: "apple_tv", device_id };
    };
    add("media_player.atv", "off", "Apple TV", "atv", { source_list: ["TV"], supported_features: 128 + 256 });
    add("remote.atv", "on", "Apple TV", "atv");
    add("media_player.pod", "off", "HomePod", "pod", { supported_features: 128 + 256 });
    add("remote.pod", "on", "HomePod", "pod");
    const wait = () => new Promise((r) => setTimeout(r, 100));
    const show = async (config) => {
      window.el.setConfig({ type: "custom:media-overview-card", illustration: false, entities: ["media_player.atv", "media_player.pod"], ...config });
      window.el.hass = { ...h, states, entities };
      await wait();
      return [...window.el.shadowRoot.querySelectorAll('[data-act="remote"]')];
    };
    const [button, ...others] = await show({});
    const at = button.dataset.k;
    button.click();
    await wait();
    const full = window.el.shadowRoot.querySelector("media-card").shadowRoot;
    window.calls.splice(0);
    full.querySelector('[data-action="remote"][data-value="up"]').click();
    const sent = window.calls.splice(0);
    window.el.shadowRoot.querySelector('[data-act="remote"]').click();
    await wait();
    return { at, others: others.length, sent: sent.map((c) => c.slice(0, 3)), folded: !window.el.shadowRoot.querySelector("media-card"), none: (await show({ show_remote: false })).length };
  });
  assert.deepEqual(seen, { at: "a-remote-media_player.atv", others: 0, sent: [["remote", "send_command", { entity_id: "remote.atv", command: "up" }]], folded: true, none: 0 });
});

live("the button of a tile is round and its icon in its middle, on a phone too", TAG, {}, async (page) => {
  const seen = await page.evaluate(async () => {
    const out = [];
    for (const width of [800, 440, 360]) {
      document.querySelector("#root").style.width = document.body.style.width = `${width}px`;
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      for (const b of window.el.shadowRoot.querySelectorAll(".tile .act")) {
        const [box, icon] = [b, b.querySelector("svg, ha-icon")].map((n) => n.getBoundingClientRect());
        out.push([box.width, box.height, Math.abs(icon.x + icon.width / 2 - box.x - box.width / 2) < 1, Math.abs(icon.y + icon.height / 2 - box.y - box.height / 2) < 1].join());
      }
    }
    return out;
  });
  assert.ok(seen.length >= 3);
  assert.deepEqual([...new Set(seen)], ["40,40,true,true"]);
});

live("the card folds on its header, by itself when nothing is on in it", TAG, { illustration: false, fold: "auto" }, async (page) => {
  const now = () => page.evaluate(() => [window.el.hasAttribute("folded"), window.el.shadowRoot.querySelector(".ovfold")?.getAttribute("aria-expanded"), !!window.el.shadowRoot.querySelector(".tile")?.getBoundingClientRect().height]);
  // Something is on, open or running there
  assert.deepEqual(await now(), [false, "true", true]);
  // A press anywhere on the header, which nothing else takes
  await page.locator(".ovfold").click({ position: { x: 4, y: 4 } });
  assert.deepEqual(await now(), [true, "false", false]);
  await page.evaluate(() => {
    window.el.hass = { ...window.el.hass ?? window.el._hass, themes: { darkMode: true } };
  });
  assert.deepEqual(await now(), [true, "false", false], "as it was left");
  assert.equal(await page.evaluate(() => window.el._awake([{}, {}])), false);
  const set = (fold) => page.evaluate((f) => window.el.setConfig({ ...window.el._config, fold: f }), fold);
  await set(true);
  assert.deepEqual(await now(), [true, "false", false]);
  await set(false);
  assert.deepEqual(await now(), [false, "true", true]);
  await set(undefined);
  assert.deepEqual(await now(), [false, undefined, true], "nothing to fold unless asked");
});

live("a list of one keeps the header of the lists with `fold`, and its own without", TAG, { illustration: false }, async (page) => {
  const read = (fold) => page.evaluate(([tag, more]) => {
    const { hass, _items } = window.el;
    const one = document.createElement(tag);
    one.setConfig({ type: `custom:${tag}`, title: "The list", illustration: false, entities: [_items[0].id], ...more });
    document.body.append(one);
    one.hass = hass;
    const $ = (s) => one.shadowRoot.querySelector(s);
    const seen = [!!$(".lone"), !!$(".ovfold"), $(".head .title")?.textContent ?? null, one.shadowRoot.querySelectorAll(".tile.wide").length, $(".head .sub")?.textContent === one._items[0].name];
    one.remove();
    return seen;
  }, [TAG, fold == null ? {} : { fold }]);
  assert.deepEqual(await read(false), [false, true, "The list", 1, true]);
  assert.deepEqual((await read()).slice(0, 2), [true, false]);
});

live("the drawings of a device, for a page that lets them be chosen: those of the editor, whatever is set", TAG, {}, async (page) => {
  const r = await page.evaluate((entity) => {
    const el = document.querySelector("#root").firstElementChild;
    const read = (more) => el.constructor.pictures({ hass: el._hass, entry: { entity, name: "Here", ...more }, language: "en" });
    const { options, auto, list } = read();
    return { options, auto, list, same: read({ picture: list.at(-1).value }).auto };
  }, "media_player.tv");
  assert.deepEqual(r.options, ["picture"]);
  assert.ok(r.auto);
  assert.equal(r.same, r.auto, "the one it has by itself, whatever is set");
  assert.ok(r.list.length > 5 && r.list.every((x) => r.options.includes(x.option) && x.value && x.label && /<(svg|img)/.test(x.art)));
});

// What still moves in the card and in the one it unfolds, with the system asking for nothing.
const moving = (page) =>
  page.evaluate(() => {
    const roots = [window.el.shadowRoot, window.el._panel?._ovCard.shadowRoot].filter(Boolean);
    return roots.map((root) => root.getAnimations().length);
  });

live("something moves without `animations: false`", TAG, {}, async (page) => {
  await page.locator('[data-k="o-media_player.lounge"]').click();
  assert.ok((await moving(page))[1] > 0);
});

live("`animations: false` stops the overview and the card it unfolds", TAG, { animations: false }, async (page) => {
  await page.locator('[data-k="o-media_player.lounge"]').click();
  assert.deepEqual(await moving(page), [0, 0]);
  assert.equal(await page.locator("media-card .progress").count(), 1);
});
