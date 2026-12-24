// ---------------------------------------------------------------------------
// The picture of the header: the player's device
// ---------------------------------------------------------------------------
import { decorSvg } from "./scene-furniture.js";
import { dotSvg, glowSvg, muted, plantSvg, rectSvg, seq, shadowSvg } from "./scene-kit.js";

// The colour of the source playing (set by the card), blue without one.
const PLAYING = "var(--mc-accent, #1e9bf0)";

// Where and how big the device stands in the scene: [height of its 140 × 120 picture, y of its feet in the picture, on
// the floor (true) or on the shelf, half the width it takes there].
const devicePlace = (kind, family) => {
  if (!family && kind === "speaker") return [90, 114, true, 44];
  if (!family && kind === "receiver") return [112, 96, false, 62];
  if (!family && kind === "tv") return [84, 112, false, 52];
  return [84, 112, false, 46];
};
const DEVICE_X = 346;

// The device's picture placed in the scene, the ids of its gradients made its own, with no box behind.
const placedDevice = (svg, kind, family) => {
  const [h, feet, floor] = devicePlace(kind, family);
  const w = (140 * h) / 120;
  const y = (floor ? 80 : 73) - (feet * h) / 120;
  return svg
    .replace(/id="mc-/g, 'id="mcb-')
    .replace(/url\(#mc-/g, "url(#mcb-")
    .replace(/<svg class="pic"/, `<svg class="mc-dev" x="${(DEVICE_X - w / 2).toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h}"`);
};

// How far the furniture of a room moves, when it is not as the others.
const ROOM_SHIFT = { none: -12, dining: 2, toilets: 8, hallway: -6, loggia: 0, veranda: 0, terrace: 0, garden: 0, pool: 0 };
const roomDecor = (k, room) => (room && room !== "living" ? decorSvg(k, room, ROOM_SHIFT[room] ?? -4, k(0.42, 0.46), null) : decorSvg(k, "living", -4));

// The header: the player's own device, large, on a low shelf of its room (`room`, else a quiet living room). `screen`: "play" (its light, and sound
// waves unless it is a screen), "pause" (a pause sign), "lit" or "off"; `device`: its picture.
export const playerScene = (k, { kind, family, screen, device, room = null }) => {
  const [, , floor, half] = devicePlace(kind, family);
  const tv = !family && kind === "tv";
  const records = seq(9).map((i) => rectSvg(254 + i * 4.2, 76, 3, 4, ["#e5484d", "#2f80ed", "#f5a623", "#43a047", "#7f77dd"][i % 5], 0.3)).join("");
  const shelf = muted(k, rectSvg(246, 73, 180, 3, "#c99a68", 1) + rectSvg(250, 76, 172, 4, "#a57a4e") + records, k(0.25, 0.35));
  const light = screen === "play" ? glowSvg(DEVICE_X, 38, 140, PLAYING, k(0.42, 0.5), 85) : screen === "lit" ? glowSvg(DEVICE_X, 38, 110, PLAYING, k(0.16, 0.22), 75) : "";
  const wave = (i) => {
    const x = half + 8 + i * 13;
    const [y, a, b] = [22 - i * 5, 19 + i * 5, 38 + i * 10];
    return `<path class="mc-wave w${i}" d="M${DEVICE_X - x} ${y}q${-9 - i * 2} ${a} 0 ${b}M${DEVICE_X + x} ${y}q${9 + i * 2} ${a} 0 ${b}" fill="none" stroke="${PLAYING}" stroke-width="3.6" stroke-linecap="round"/>`;
  };
  const waves = screen === "play" && !tv ? (floor ? [0, 1] : [0, 1, 2]).map(wave).join("") : "";
  const pause = screen === "pause" ? dotSvg(DEVICE_X + half, 18, 11, "#f59e0b", 'stroke="#fff" stroke-width="2"') +
    rectSvg(DEVICE_X + half - 4.6, 13, 3.2, 10, "#fff", 1) + rectSvg(DEVICE_X + half + 1.4, 13, 3.2, 10, "#fff", 1) : "";
  return roomDecor(k, room) + plantSvg(k, 440) + (floor ? "" : shelf) + light + waves + shadowSvg(DEVICE_X, half, k) + placedDevice(device, kind, family) + pause;
};
