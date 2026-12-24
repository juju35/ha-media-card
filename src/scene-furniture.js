// ---------------------------------------------------------------------------
// The furniture of the room, kept quiet behind the subject
// ---------------------------------------------------------------------------
import { fadedIn, muted, nextId } from "./scene-kit.js";

// The furniture of each place, 230 × 80 (x 200 to 430): `{day|night}` where the two differ. Drawn in full colour here,
// muted towards the wall by decorSvg().
export const DECOR_PARTS = {
  living: `<g transform="translate(226 81) scale(0.94)"><ellipse cx="35" cy="0" rx="38" ry="2" fill="#000" opacity=".16"/>
    <path d="M8 -4v4M62 -4v4" stroke="{#7a5438|#3c2b20}" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M8 -28Q8 -33 13 -33H57Q62 -33 62 -28V-10H8Z" fill="{#6da0cb|#4d7094}"/>
    <path d="M35 -32V-15" stroke="{#3f709c|#2a4058}" stroke-width="1"/>
    <rect x="8" y="-17" width="54" height="10" rx="2.5" fill="{#7fb0d8|#5a7fa8}"/>
    <path d="M35 -17v10M10 -7.5H60" stroke="{#3f709c|#2a4058}" stroke-width="1"/>
    <path d="M0 -18Q0 -23 5 -23Q10 -23 10 -18V-4H2Q0 -4 0 -6ZM60 -18Q60 -23 65 -23Q70 -23 70 -18V-6Q70 -4 68 -4H60Z" fill="{#6da0cb|#4d7094}" stroke="{#3f709c|#2a4058}" stroke-width=".7"/>
    <rect x="13" y="-28" width="13" height="12" rx="2.5" fill="#ffd166" transform="rotate(-8 19 -22)" opacity="{1|0.75}"/>
    </g><rect x="234" y="12" width="26" height="20" fill="{#fff|#8b95a6}" rx="1" stroke="#c99a68" stroke-width="1.6"/>
    <path d="M236 30l8 -9l5 5l4 -4l6 8Z" fill="#8fcb9f"/>
    <g transform="translate(306 80)"><path d="M0 -10Q-9 -16 -10 -27Q-1 -22 0 -10M0 -10Q9 -15 11 -25Q2 -21 0 -10M0 -10Q-3 -22 1 -33Q5 -22 0 -10M0 -10Q-10 -10 -14 -17Q-5 -18 0 -10M0 -10Q9 -9 14 -15Q6 -17 0 -10" fill="{#4aa564|#2f7a4e}"/>
    <path d="M0 -10Q-5 -18 -9 -25M0 -10Q5 -17 10 -24M0 -10Q0 -22 1 -31" stroke="{#2f8048|#235e3b}" stroke-width=".8" fill="none"/>
    <path d="M-7 -11H7L5 0H-5Z" fill="{#d0744a|#8a4a2c}"/>
    <rect x="-8" y="-13" width="16" height="3.2" rx="1" fill="{#e08a5e|#9b5635}"/>
    </g><rect x="264" y="18" width="18" height="14" fill="{#fff|#8b95a6}" rx="1" stroke="#c99a68" stroke-width="1.6"/>
    <circle cx="273" cy="25" r="4" fill="#ff8a5c"/>`,
};

// The furniture of a place, muted, fading in after the text (`fade`), with a clearing behind the subject (`clear`:
// x, y and the two radii).
export const decorSvg = (k, name, dx = 0, m = undefined, clear = [344, 36, 82, 38], fade = true) => {
  const parts = DECOR_PARTS[name].replace(/\{([^{}|]*)\|([^{}|]*)\}/g, k("$1", "$2"));
  let g = `<g transform="translate(${dx} 0)">${muted(k, parts, m ?? undefined)}</g>`;
  if (fade) g = fadedIn(g);
  if (!clear) return g;
  const id = nextId();
  const [x, y, rx, ry] = clear;
  return `${g}<radialGradient id="${id}"><stop offset="0" stop-color="${k.wall}" stop-opacity=".95"/><stop offset=".62" stop-color="${k.wall}" stop-opacity=".8"/><stop offset="1" stop-color="${k.wall}" stop-opacity="0"/></radialGradient><ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#${id})"/>`;
};
