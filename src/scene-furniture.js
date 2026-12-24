// ---------------------------------------------------------------------------
// The furniture of the room types, kept quiet behind the subject
// ---------------------------------------------------------------------------
import { fadedIn, muted, nextId } from "./scene-kit.js";

// The furniture of each place, 230 × 80 (x 200 to 430): `{day|night}` where the two differ. Drawn in full colour here,
// muted towards the wall by decorSvg().
export const DECOR_PARTS = {
  none: `<rect x="236" y="16" width="34" height="26" fill="{#fff|#8b95a6}" rx="1" stroke="#c99a68" stroke-width="1.6"/>
    <path d="M238 40l9 -12l7 7l5 -5l9 10Z" fill="#8fcb9f"/>
    <circle cx="261" cy="24" r="3" fill="#ffc933"/>
    <rect x="240" y="58" width="60" height="4" fill="{#c99a68|#7a5a40}" rx="1"/>
    <path d="M246 62v18M294 62v18" stroke="{#a57a4e|#5b4130}" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M264 58q-5 -8 0 -12h6q5 4 0 12Z" fill="#e8705a"/>
    <g transform="translate(314 80)"><path d="M0 -10Q-9 -16 -10 -27Q-1 -22 0 -10M0 -10Q9 -15 11 -25Q2 -21 0 -10M0 -10Q-3 -22 1 -33Q5 -22 0 -10M0 -10Q-10 -10 -14 -17Q-5 -18 0 -10M0 -10Q9 -9 14 -15Q6 -17 0 -10" fill="{#4aa564|#2f7a4e}"/>
    <path d="M0 -10Q-5 -18 -9 -25M0 -10Q5 -17 10 -24M0 -10Q0 -22 1 -31" stroke="{#2f8048|#235e3b}" stroke-width=".8" fill="none"/>
    <path d="M-7 -11H7L5 0H-5Z" fill="{#d0744a|#8a4a2c}"/>
    <rect x="-8" y="-13" width="16" height="3.2" rx="1" fill="{#e08a5e|#9b5635}"/>
    </g>`,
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
  bedroom: `<rect x="222" y="38" width="8" height="42" fill="{#a87447|#5b4130}" rx="2"/>
    <rect x="226" y="60" width="92" height="14" fill="{#8fa8e8|#4a5a94}" rx="3"/>
    <rect x="228" y="54" width="28" height="10" fill="#fff" rx="4"/>
    <path d="M254 56h60q5 0 5 6v8h-65Z" fill="{#5f7fd8|#38488a}"/>
    <path d="M254 63q30 5 65 0" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".5"/>
    <rect x="226" y="73" width="92" height="3" fill="{#a87447|#5b4130}" rx="1"/>
    <path d="M230 76v4M315 76v4" stroke="{#8a5a34|#3d2b1f}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="236" y="12" width="34" height="22" fill="{#fff|#8b95a6}" rx="1" stroke="#c99a68" stroke-width="1.6"/>
    <circle cx="253" cy="23" r="6" fill="#c9b8ff"/>`,
  kids: `<path d="M218 6Q262 18 330 6" stroke="{#c9a27a|#7a6a58}" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M226 10h9l-4.5 8Z" fill="#ff7a90"/>
    <path d="M241 12h9l-4.5 8Z" fill="#ffc531"/>
    <path d="M256 13h9l-4.5 8Z" fill="#3fb8e8"/>
    <path d="M271 13h9l-4.5 8Z" fill="#6bb04f"/>
    <path d="M286 12h9l-4.5 8Z" fill="#ff7a90"/>
    <path d="M301 11h9l-4.5 8Z" fill="#ffc531"/>
    <path d="M316 9h9l-4.5 8Z" fill="#3fb8e8"/>
    <rect x="224" y="30" width="4" height="50" fill="{#e8705a|#8f4538}" rx="1"/>
    <rect x="286" y="30" width="4" height="50" fill="{#e8705a|#8f4538}" rx="1"/>
    <rect x="226" y="42" width="62" height="6" fill="{#e8705a|#8f4538}" rx="1"/>
    <rect x="228" y="37" width="58" height="6" fill="#ffd98a" rx="2"/>
    <rect x="230" y="34" width="14" height="6" fill="#fff" rx="2.5"/>
    <rect x="226" y="68" width="62" height="6" fill="{#e8705a|#8f4538}" rx="1"/>
    <rect x="228" y="63" width="58" height="6" fill="#9fdcf5" rx="2"/>
    <rect x="230" y="60" width="14" height="6" fill="#fff" rx="2.5"/>
    <path d="M280 32V80M272 32V80M272 42h8M272 52h8M272 62h8M272 72h8" stroke="{#b9503d|#6b3027}" stroke-width="1.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="298" y="68" width="12" height="12" fill="#3fb8e8" rx="1.5"/>
    <text x="304" y="77.5" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">A</text><rect x="310" y="68" width="12" height="12" fill="#ffc531" rx="1.5"/>
    <text x="316" y="77.5" text-anchor="middle" font-size="9" font-weight="700" fill="#fff">B</text><circle cx="304" cy="62" r="6" fill="#ff7a5c"/>`,
  kitchen: `<rect x="226" y="6" width="20" height="22" fill="{#a6cad4|#4b6a7d}" rx="1"/>
    <rect x="228" y="8" width="16" height="18" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <circle cx="242" cy="23" r=".9" fill="#fff"/>
    <rect x="248" y="6" width="20" height="22" fill="{#a6cad4|#4b6a7d}" rx="1"/>
    <rect x="250" y="8" width="16" height="18" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <circle cx="264" cy="23" r=".9" fill="#fff"/>
    <rect x="270" y="6" width="20" height="22" fill="{#a6cad4|#4b6a7d}" rx="1"/>
    <rect x="272" y="8" width="16" height="18" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <circle cx="286" cy="23" r=".9" fill="#fff"/>
    <rect x="222" y="55" width="104" height="25" fill="{#a6cad4|#4b6a7d}"/>
    <rect x="219" y="52" width="110" height="4" fill="{#c99a68|#7a5a40}" rx="1"/>
    <rect x="226" y="59" width="22" height="20" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <path d="M233 62.5h8" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="251" y="59" width="22" height="20" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <path d="M258 62.5h8" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="276" y="59" width="22" height="20" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <path d="M283 62.5h8" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="301" y="59" width="22" height="20" fill="{#8fb8c4|#3f5a6b}" rx="1"/>
    <path d="M308 62.5h8" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="277" y="59" width="22" height="20" fill="#2c3642" rx="1.5"/>
    <rect x="280" y="65" width="16" height="10" fill="#ff9d4a" rx="1"/>
    <rect x="279" y="49.5" width="18" height="2.5" fill="#20262e" rx="1"/>
    <rect x="282" y="42" width="12" height="8" fill="#e2503c" rx="1.5"/>
    <rect x="281" y="40.5" width="14" height="2.2" fill="#c23d2b" rx="1"/>
    <path d="M286 38q-2 -3 0 -5M291 38q-2 -3 0 -5" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M236 52V44q0 -4 5 -4t5 4" stroke="#8b98a8" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  dining: `<rect x="230" y="12" width="30" height="22" fill="{#fff|#8b95a6}" rx="1" stroke="#c99a68" stroke-width="1.6"/>
    <path d="M232 32l9 -10l6 6l4 -4l7 8Z" fill="#e8a07a"/>
    <ellipse cx="276" cy="58" rx="42" ry="3" fill="{#c99a68|#7a5a40}"/>
    <rect x="234" y="58" width="84" height="2.6" fill="{#a57a4e|#5b4130}" rx="1"/>
    <path d="M276 60v18M262 79h28" stroke="{#a57a4e|#5b4130}" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M224 42V79M224 60h13V79" stroke="{#8a6038|#6b4d35}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M328 42V79M328 60h-13V79" stroke="{#8a6038|#6b4d35}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M268 56h16q-1 -6 -8 -6t-8 6Z" fill="#fff"/>
    <circle cx="273" cy="50" r="3" fill="#e2574c"/>
    <circle cx="279" cy="49.5" r="3" fill="#f2b03d"/>
    <path d="M296 49h9v5q0 3 -3 3h-3q-3 0 -3 -3Z" fill="#4f86c6"/>
    <path d="M305 50.5q3.5 0 0 4" stroke="#4f86c6" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  office: `<rect x="224" y="56" width="100" height="4" fill="{#c99a68|#7a5a40}" rx="1"/>
    <path d="M230 60v20M318 60v20" stroke="{#a57a4e|#5b4130}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="292" y="60" width="24" height="18" fill="{#f3f5f7|#59667a}" rx="1"/>
    <path d="M300 66h8M300 72h8" stroke="#8b98a8" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="246" y="28" width="46" height="25" fill="#1c2330" rx="2"/>
    <rect x="248" y="30" width="42" height="20.5" fill="#4365b4" rx="1"/>
    <path d="M252 36h14M252 40h24M252 44h10" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".7"/>
    <rect x="265" y="53" width="8" height="3" fill="#59636f"/>
    <rect x="224" y="12" width="42" height="3" fill="{#a87447|#6b4d35}" rx="1"/>
    <rect x="228" y="2" width="5" height="10" fill="#e2574c" rx="0.6"/>
    <rect x="234" y="4" width="5" height="8" fill="#4f86c6" rx="0.6"/>
    <rect x="240" y="1" width="5" height="11" fill="#f2b03d" rx="0.6"/>
    <rect x="246" y="3" width="5" height="9" fill="#6bb04f" rx="0.6"/>
    <path d="M232 48h9v5q0 3 -3 3h-3q-3 0 -3 -3Z" fill="#ef7a5a"/>
    <path d="M241 49.5q3.5 0 0 4" stroke="#ef7a5a" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="236" y="64" width="20" height="3" fill="#24303d" rx="1.5"/>
    <path d="M246 67v10M238 79h16" stroke="#24303d" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  loggia: `{|<g fill="#fff" opacity=".8"><circle cx="262" cy="30" r=".7"/>
    <circle cx="292" cy="36" r=".8"/>
    <circle cx="238" cy="33" r=".6"/>
    <circle cx="306" cy="31" r=".7"/>
    </g>}<g transform="translate(270 35) scale(.55)" fill="{#fff|#485c7e}"><circle cx="-14" cy="0" r="7"/>
    <circle cx="-4" cy="-6" r="9.5"/>
    <circle cx="9" cy="-3" r="8"/>
    <rect x="-21" y="-1" width="39" height="8" rx="4"/>
    </g><path d="M200 74Q222 60 262 64T330 60V80H200Z" fill="{#b9dba9|#24485a}"/>
    <path d="M200 78Q240 69 280 71T330 68V80H200Z" fill="{#98cc7c|#23503f}"/>
    <path d="M220 52H316M220 76H316" stroke="{#425974|#7b8fa8}" stroke-width="2.6"/>
    <path d="M230 52V76M241 52V76M252 52V76M263 52V76M274 52V76M285 52V76M296 52V76M307 52V76" stroke="{#425974|#7b8fa8}" stroke-width="1.3"/>
    <path d="M220 8L227 17V80H220Z" fill="{#d3d1cd|#363d4b}"/>
    <rect x="220" y="7" width="98" height="10" fill="{#a67e55|#654c37}"/>
    <path d="M220 12H318" stroke="{#7d5a39|#443224}" stroke-width=".8"/>
    <rect x="315" y="0" width="160" height="80" fill="{#f3f0ea|#434b5b}"/>
    <path d="M315 8V80" stroke="{#d3d1cd|#363d4b}" stroke-width="1.6"/>
    <rect x="208" y="0" width="270" height="8" fill="{#fbfaf7|#525b6c}"/>
    <path d="M208 8H480" stroke="{#d3d1cd|#363d4b}"/>
    <rect x="209" y="6" width="12" height="74" fill="{#fbfaf7|#525b6c}"/>
    <rect x="207" y="75" width="16" height="5" rx=".8" fill="{#c9c9cb|#6d7689}"/>
    <path d="M223 15Q252 36 270 19Q296 32 314 16" stroke="{#644937|#8a6a50}" fill="none"/>
    <circle cx="227" cy="18" r="{|7" fill="#ffd257" opacity=".2"/>
    <circle cx="227" cy="18" r="4.2" fill="#ffd257" opacity=".3"/>
    <circle cx="227" cy="18" r="}2.2" fill="{#ffe9a8|#fff6d0}" stroke="{#c99a4a|none}" stroke-width=".5"/>
    <circle cx="240" cy="24" r="{|7" fill="#ffd257" opacity=".2"/>
    <circle cx="240" cy="24" r="4.2" fill="#ffd257" opacity=".3"/>
    <circle cx="240" cy="24" r="}2.2" fill="{#ffe9a8|#fff6d0}" stroke="{#c99a4a|none}" stroke-width=".5"/>
    <circle cx="254" cy="26" r="{|7" fill="#ffd257" opacity=".2"/>
    <circle cx="254" cy="26" r="4.2" fill="#ffd257" opacity=".3"/>
    <circle cx="254" cy="26" r="}2.2" fill="{#ffe9a8|#fff6d0}" stroke="{#c99a4a|none}" stroke-width=".5"/>
    <circle cx="268" cy="22" r="{|7" fill="#ffd257" opacity=".2"/>
    <circle cx="268" cy="22" r="4.2" fill="#ffd257" opacity=".3"/>
    <circle cx="268" cy="22" r="}2.2" fill="{#ffe9a8|#fff6d0}" stroke="{#c99a4a|none}" stroke-width=".5"/>
    <circle cx="282" cy="23" r="{|7" fill="#ffd257" opacity=".2"/>
    <circle cx="282" cy="23" r="4.2" fill="#ffd257" opacity=".3"/>
    <circle cx="282" cy="23" r="}2.2" fill="{#ffe9a8|#fff6d0}" stroke="{#c99a4a|none}" stroke-width=".5"/>
    <circle cx="296" cy="25" r="{|7" fill="#ffd257" opacity=".2"/>
    <circle cx="296" cy="25" r="4.2" fill="#ffd257" opacity=".3"/>
    <circle cx="296" cy="25" r="}2.2" fill="{#ffe9a8|#fff6d0}" stroke="{#c99a4a|none}" stroke-width=".5"/>
    <circle cx="309" cy="20" r="{|7" fill="#ffd257" opacity=".2"/>
    <circle cx="309" cy="20" r="4.2" fill="#ffd257" opacity=".3"/>
    <circle cx="309" cy="20" r="}2.2" fill="{#ffe9a8|#fff6d0}" stroke="{#c99a4a|none}" stroke-width=".5"/>
    <rect x="240" y="77" width="84" height="3" rx="1.5" fill="{#e0762f|#a5562a}"/>
    <path d="M243 78.5H321" stroke="#ffddb7" stroke-width=".8" stroke-dasharray="3 3"/>
    <g transform="translate(232 80) scale(.95)"><path d="M0 -10Q-9 -16 -10 -27Q-1 -22 0 -10M0 -10Q9 -15 11 -25Q2 -21 0 -10M0 -10Q-3 -22 1 -33Q5 -22 0 -10M0 -10Q-10 -10 -14 -17Q-5 -18 0 -10M0 -10Q9 -9 14 -15Q6 -17 0 -10" fill="{#4aa564|#2f7a4e}"/>
    <path d="M-7 -11H7L5 0H-5Z" fill="{#e0762f|#a5562a}"/>
    <rect x="-8" y="-13" width="16" height="3.2" rx="1" fill="{#ef8f4c|#b9683a}"/>
    </g><g transform="translate(244 0)"><path d="M8 72L5 79M42 72L45 79" stroke="{#a87a4c|#6b5039}" stroke-width="3.4" stroke-linecap="round"/>
    <rect y="43" width="48" height="31" rx="9" fill="{#9d49bf|#69408a}"/>
    <rect x="6" y="60" width="41" height="11" rx="5" fill="{#b562d6|#7e4fa0}" stroke="{#d9a0ee|#b98ad0}"/>
    <rect y="54" width="10" height="20" rx="4" fill="{#9d49bf|#69408a}" stroke="{#8a3aad|#55327a}" stroke-width=".6"/>
    <g transform="rotate(-10 23 54)"><rect x="15" y="47" width="17" height="14" rx="3.5" fill="{#12a594|#0f8577}"/>
    <path d="M19 54l4.5 -4l4.5 4l-4.5 4Z" fill="none" stroke="#fff" opacity=".7"/>
    </g></g><path d="M309 65V77M302 77.5H316" stroke="{#425974|#7b8fa8}" stroke-width="2.6" stroke-linecap="round"/>
    <rect x="296" y="62" width="26" height="4" rx="1.8" fill="{#a87a4c|#6b5039}"/>
    <rect x="304" y="56" width="7" height="6" rx="1" fill="#fff"/>
    <path d="M311 57.5q3 0 0 3" fill="none" stroke="#fff" stroke-width="1.1"/>`,
  nursery: `<path d="M262 0V7M245 9Q262 4 279 9M245 9v7M262 7v10M279 9v6" stroke="#8b98a8" stroke-width="1.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M245 16l1.5 3.2l3.5 .4l-2.6 2.4l.7 3.5l-3.1 -1.7l-3.1 1.7l.7 -3.5l-2.6 -2.4l3.5 -.4Z" fill="#ffc531"/>
    <path d="M264 17a5 5 0 1 0 3 8a5.5 5.5 0 0 1 -3 -8Z" fill="#8fb4f0"/>
    <circle cx="276" cy="19" r="3" fill="#fff"/>
    <circle cx="280" cy="17.5" r="3.6" fill="#fff"/>
    <circle cx="283.5" cy="19.5" r="2.6" fill="#fff"/>
    <rect x="274" y="19" width="11" height="3.2" fill="#fff" rx="1.6"/>
    <path d="M306 9a9 9 0 1 0 8 13a10 10 0 0 1 -8 -13Z" fill="{#ffd98a|#ffe08a}"/>
    <circle cx="318" cy="12" r="1.2" fill="#ffc531"/>
    <circle cx="322" cy="20" r="0.9" fill="#ffc531"/>
    <ellipse cx="264" cy="79.6" rx="48" ry="1.6" fill="#f3a6b8"/>
    <rect x="230" y="62" width="66" height="8" fill="{#fff|#c4cdd8}" rx="2"/>
    <path d="M252 62h40q4 0 4 4v4h-44Z" fill="#a8d8c0"/>
    <circle cx="260" cy="66" r="1.3" fill="#fff"/>
    <circle cx="270" cy="66" r="1.3" fill="#fff"/>
    <circle cx="281" cy="66" r="1.3" fill="#fff"/>
    <circle cx="241" cy="57" r="5" fill="#c08a5b"/>
    <circle cx="237.5" cy="52.8" r="1.9" fill="#c08a5b"/>
    <circle cx="244.5" cy="52.8" r="1.9" fill="#c08a5b"/>
    <ellipse cx="241" cy="58.8" rx="2.4" ry="1.8" fill="#e8c9a0"/>
    <circle cx="239.3" cy="56" r="0.7" fill="#24303d"/>
    <circle cx="242.7" cy="56" r="0.7" fill="#24303d"/>
    <rect x="233" y="44" width="2" height="28" fill="{#fff|#c4cdd8}" rx="1"/>
    <rect x="240" y="44" width="2" height="28" fill="{#fff|#c4cdd8}" rx="1"/>
    <rect x="247" y="44" width="2" height="28" fill="{#fff|#c4cdd8}" rx="1"/>
    <rect x="254" y="44" width="2" height="28" fill="{#fff|#c4cdd8}" rx="1"/>
    <rect x="261" y="44" width="2" height="28" fill="{#fff|#c4cdd8}" rx="1"/>
    <rect x="268" y="44" width="2" height="28" fill="{#fff|#c4cdd8}" rx="1"/>
    <rect x="275" y="44" width="2" height="28" fill="{#fff|#c4cdd8}" rx="1"/>
    <rect x="282" y="44" width="2" height="28" fill="{#fff|#c4cdd8}" rx="1"/>
    <rect x="289" y="44" width="2" height="28" fill="{#fff|#c4cdd8}" rx="1"/>
    <rect x="226" y="41" width="74" height="4" fill="{#fff|#c4cdd8}" rx="2"/>
    <rect x="226" y="70" width="74" height="5" fill="{#fff|#c4cdd8}" rx="2"/>
    <rect x="224" y="36" width="5" height="44" fill="{#fff|#c4cdd8}" rx="2"/>
    <rect x="297" y="36" width="5" height="44" fill="{#fff|#c4cdd8}" rx="2"/>
    <circle cx="226.5" cy="35" r="3" fill="#ffc531"/>
    <circle cx="299.5" cy="35" r="3" fill="#ffc531"/>
    <rect x="308" y="68" width="12" height="12" fill="#8fb4f0" rx="1.5"/>
    <rect x="310" y="57" width="11" height="11" fill="#ff9fb5" rx="1.5"/>
    <path d="M312 62.5h7M315.5 59v7" stroke="#fff" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  teen: `<rect x="228" y="6" width="20" height="27" fill="{#fff|#8b95a6}" rx="1" stroke="#c99a68" stroke-width="1.6"/>
    <rect x="230" y="8" width="16" height="23" fill="#7f77dd"/>
    <path d="M234 27l4 -14l4 14Z" fill="#ffc531"/>
    <circle cx="242" cy="12" r="2" fill="#ff7a90"/>
    <rect x="253" y="9" width="28" height="19" fill="{#ff8a5c|#a5562a}" rx="1"/>
    <path d="M258 24l7 -11l-1 6h5l-7 9l1 -5Z" fill="#fff"/>
    <path d="M288 6H326" stroke="#ff5fa8" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M288 6H326" stroke="#ffd0e6" stroke-width="0.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="222" y="48" width="6" height="32" fill="{#8a5a34|#3d2b1f}" rx="2"/>
    <rect x="226" y="64" width="72" height="10" fill="{#3fa3a0|#256462}" rx="3"/>
    <rect x="229" y="57" width="22" height="9" fill="{#fff|#c4cdd8}" rx="4"/>
    <path d="M248 60h46q4 0 4 5v7h-50Z" fill="{#4fbdb8|#2f7a77}"/>
    <path d="M258 60v12M268 60v12M278 60v12M288 60v12" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>
    <rect x="224" y="73" width="75" height="3" fill="{#8a5a34|#3d2b1f}" rx="1"/>
    <path d="M229 76v4M295 76v4" stroke="{#8a5a34|#3d2b1f}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M263 58q0 -9 7 -9t7 9" stroke="#24303d" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="260.5" y="55" width="4.5" height="7" fill="#ff5a5f" rx="2"/>
    <rect x="275" y="55" width="4.5" height="7" fill="#ff5a5f" rx="2"/>
    <g transform="rotate(9 314 80)"><rect x="312" y="20" width="4" height="34" fill="{#8a5a34|#3d2b1f}" rx="1"/>
    <rect x="310.5" y="14" width="7" height="8" fill="#24303d" rx="1.5"/>
    <path d="M314 46q9 0 8 8q-1 4 1 7q4 12 -9 13q-13 -1 -9 -13q2 -3 1 -7q-1 -8 8 -8Z" fill="{#e2574c|#96372f}"/>
    <circle cx="314" cy="58" r="3.2" fill="#24303d"/>
    <path d="M312.8 24v42M315.2 24v42" stroke="#fff" stroke-width="0.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="310" y="67" width="8" height="2" fill="#24303d" rx="1"/>
    </g>`,
  guest: `<rect x="256" y="5" width="34" height="18" fill="{#fff|#8b95a6}" rx="1" stroke="#c99a68" stroke-width="1.6"/>
    <path d="M258 21l9 -9l6 6l5 -4l10 7Z" fill="#7fb0d8"/>
    <circle cx="281" cy="11" r="2.4" fill="#ffc933"/>
    <rect x="220" y="32" width="92" height="46" fill="{#c98f8a|#74504e}" rx="7"/>
    <path d="M243 35v25" stroke="{#a8706b|#573a38}" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M266 35v25" stroke="{#a8706b|#573a38}" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M289 35v25" stroke="{#a8706b|#573a38}" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="231.5" cy="45" r="1.5" fill="{#a8706b|#573a38}"/>
    <circle cx="254.5" cy="45" r="1.5" fill="{#a8706b|#573a38}"/>
    <circle cx="277.5" cy="45" r="1.5" fill="{#a8706b|#573a38}"/>
    <circle cx="300.5" cy="45" r="1.5" fill="{#a8706b|#573a38}"/>
    <rect x="226" y="50" width="36" height="13" fill="{#fff|#c4cdd8}" rx="5"/>
    <rect x="270" y="50" width="36" height="13" fill="{#fff|#c4cdd8}" rx="5"/>
    <rect x="232" y="54" width="24" height="9" fill="{#f2c9a0|#8a6a50}" rx="3.5"/>
    <rect x="276" y="54" width="24" height="9" fill="{#f2c9a0|#8a6a50}" rx="3.5"/>
    <rect x="222" y="61" width="88" height="14" fill="{#f3ece2|#8b8f9c}" rx="4"/>
    <path d="M222 67h88v6q0 2 -3 2h-82q-3 0 -3 -2Z" fill="{#8fc0b4|#4a7268}"/>
    <path d="M222 67h88" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".6"/>
    <rect x="254" y="57.5" width="24" height="4" fill="#7fb0d8" rx="1.5"/>
    <rect x="256" y="54" width="20" height="4" fill="#fff" rx="1.5"/>
    <path d="M266 54v7.5" stroke="#ff8a5c" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M227 75v5M305 75v5" stroke="{#8a5a34|#3d2b1f}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M320 58v-8h8v8" stroke="#59636f" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="314" y="57" width="20" height="21" fill="{#e0963f|#8c5c28}" rx="2.5"/>
    <path d="M319 57v21M329 57v21" stroke="{#b06f25|#623f19}" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="318" cy="79" r="1.4" fill="#24303d"/>
    <circle cx="330" cy="79" r="1.4" fill="#24303d"/>`,
  cinema: `<rect x="224" y="2" width="92" height="45" fill="#24303d" rx="2"/>
    <rect x="227" y="5" width="86" height="39" fill="{#3a4a86|#26336a}"/>
    <circle cx="286" cy="19" r="8" fill="#ffd98a"/>
    <path d="M227 44V34l17 -13l12 10l13 -16l18 18l10 -7l16 12v6Z" fill="#6d5bb0"/>
    <path d="M227 44v-5q20 -7 42 -1t44 -3v9Z" fill="#33306a"/>
    <path d="M263 18l6 -3l5 5" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M216 0h5V50q-2.5 3 -5 0Z" fill="#c43f4e"/>
    <path d="M312 0h5V50q-2.5 3 -5 0Z" fill="#c43f4e"/>
    <path d="M221 0h5V50q-2.5 3 -5 0Z" fill="#a83240"/>
    <path d="M317 0h5V50q-2.5 3 -5 0Z" fill="#a83240"/>
    <path d="M226 0h5V50q-2.5 3 -5 0Z" fill="#c43f4e"/>
    <path d="M322 0h5V50q-2.5 3 -5 0Z" fill="#c43f4e"/>
    <rect x="224" y="54" width="26" height="22" fill="{#c23d4a|#7d2832}" rx="6"/>
    <rect x="227" y="57" width="20" height="9" fill="{#d9606b|#96404a}" rx="4"/>
    <rect x="222" y="64" width="5" height="14" fill="{#96303b|#5b1d25}" rx="2"/>
    <rect x="247" y="64" width="5" height="14" fill="{#96303b|#5b1d25}" rx="2"/>
    <path d="M227 78v2M247 78v2" stroke="#24303d" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="254" y="54" width="26" height="22" fill="{#c23d4a|#7d2832}" rx="6"/>
    <rect x="257" y="57" width="20" height="9" fill="{#d9606b|#96404a}" rx="4"/>
    <rect x="252" y="64" width="5" height="14" fill="{#96303b|#5b1d25}" rx="2"/>
    <rect x="277" y="64" width="5" height="14" fill="{#96303b|#5b1d25}" rx="2"/>
    <path d="M257 78v2M277 78v2" stroke="#24303d" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="284" y="54" width="26" height="22" fill="{#c23d4a|#7d2832}" rx="6"/>
    <rect x="287" y="57" width="20" height="9" fill="{#d9606b|#96404a}" rx="4"/>
    <rect x="282" y="64" width="5" height="14" fill="{#96303b|#5b1d25}" rx="2"/>
    <rect x="307" y="64" width="5" height="14" fill="{#96303b|#5b1d25}" rx="2"/>
    <path d="M287 78v2M307 78v2" stroke="#24303d" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M316 66h12l-2 14h-8Z" fill="#fff"/>
    <path d="M319.5 67l.6 12M324.5 67l-.6 12" stroke="#e2574c" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="318" cy="64.5" r="2.6" fill="#ffe9a8"/>
    <circle cx="322" cy="63" r="3" fill="#ffe9a8"/>
    <circle cx="326" cy="64.5" r="2.6" fill="#ffe9a8"/>`,
  games: `<circle cx="244" cy="23" r="15" fill="#24303d"/>
    <circle cx="244" cy="23" r="12.5" fill="{#f3e3c0|#b5a685}"/>
    <path d="M244 11V35" stroke="#24303d" stroke-width="2.6" transform="rotate(0 244 23)" opacity=".75"/>
    <path d="M244 11V35" stroke="#24303d" stroke-width="2.6" transform="rotate(45 244 23)" opacity=".75"/>
    <path d="M244 11V35" stroke="#24303d" stroke-width="2.6" transform="rotate(90 244 23)" opacity=".75"/>
    <path d="M244 11V35" stroke="#24303d" stroke-width="2.6" transform="rotate(135 244 23)" opacity=".75"/>
    <circle cx="244" cy="23" r="7.5" fill="none" stroke="#3f9c55" stroke-width="1.6"/>
    <circle cx="244" cy="23" r="3" fill="#3f9c55"/>
    <circle cx="244" cy="23" r="1.5" fill="#e2574c"/>
    <path d="M247 20l9 -6" stroke="#ffc531" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M255 12l5 -2l-1 5Z" fill="#e2574c"/>
    <rect x="270" y="10" width="40" height="24" fill="{#a57a4e|#5b4130}" rx="1.5"/>
    <rect x="272.5" y="12.5" width="35" height="19" fill="{#2f4a44|#1f322e}" rx="0.8"/>
    <path d="M277 18h9M277 23h12M277 27.5h7M296 17v10M300 17v10M304 17v10" stroke="#fff" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".75"/>
    <rect x="218" y="51" width="106" height="5" fill="{#8a5a34|#3d2b1f}" rx="2"/>
    <rect x="222" y="47" width="98" height="5" fill="{#2f9a5c|#1f6b40}" rx="1.5"/>
    <path d="M222 56h98l-5 9h-88Z" fill="{#a57a4e|#5b4130}"/>
    <path d="M230 65h9l-2 15h-5ZM303 65h9l-2 15h-5Z" fill="{#8a5a34|#3d2b1f}"/>
    <circle cx="222" cy="52" r="2" fill="#24303d"/>
    <circle cx="271" cy="52" r="2" fill="#24303d"/>
    <circle cx="320" cy="52" r="2" fill="#24303d"/>
    <circle cx="246" cy="45" r="2.6" fill="#ffc531"/>
    <circle cx="245.2" cy="44.1" r="0.7" fill="#fff"/>
    <circle cx="252" cy="45" r="2.6" fill="#e2574c"/>
    <circle cx="251.2" cy="44.1" r="0.7" fill="#fff"/>
    <circle cx="258" cy="45" r="2.6" fill="#4f86c6"/>
    <circle cx="257.2" cy="44.1" r="0.7" fill="#fff"/>
    <circle cx="290" cy="45" r="2.6" fill="#fff"/>
    <circle cx="289.2" cy="44.1" r="0.7" fill="#fff"/>
    <circle cx="249" cy="41.5" r="2.6" fill="#7f77dd"/>
    <circle cx="248.2" cy="40.6" r="0.7" fill="#fff"/>
    <circle cx="255" cy="41.5" r="2.6" fill="#ff8a5c"/>
    <circle cx="254.2" cy="40.6" r="0.7" fill="#fff"/>
    <circle cx="252" cy="37" r="2.6" fill="#24303d"/>
    <circle cx="251.2" cy="36.1" r="0.7" fill="#fff"/>
    <path d="M330 78L300 42" stroke="#d9b27c" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M330 78l-7 -8.4" stroke="{#8a5a34|#3d2b1f}" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  veranda: `<rect x="200" y="62" width="276" height="18" fill="{#f1ece2|#4a5261}"/>
    <path d="M200 62H476" stroke="{#c9c4b8|#343b49}" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M200 8H476V2H200Z" fill="{#fff|#7d889b}"/>
    <rect x="212.3" y="4" width="3.4" height="60" fill="{#fff|#7d889b}"/>
    <path d="M215.7 8V62" stroke="{#c3ccd6|#4b5566}" stroke-width="0.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="246.3" y="4" width="3.4" height="60" fill="{#fff|#7d889b}"/>
    <path d="M249.7 8V62" stroke="{#c3ccd6|#4b5566}" stroke-width="0.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="280.3" y="4" width="3.4" height="60" fill="{#fff|#7d889b}"/>
    <path d="M283.7 8V62" stroke="{#c3ccd6|#4b5566}" stroke-width="0.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="314.3" y="4" width="3.4" height="60" fill="{#fff|#7d889b}"/>
    <path d="M317.7 8V62" stroke="{#c3ccd6|#4b5566}" stroke-width="0.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="348.3" y="4" width="3.4" height="60" fill="{#fff|#7d889b}"/>
    <path d="M351.7 8V62" stroke="{#c3ccd6|#4b5566}" stroke-width="0.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="382.3" y="4" width="3.4" height="60" fill="{#fff|#7d889b}"/>
    <path d="M385.7 8V62" stroke="{#c3ccd6|#4b5566}" stroke-width="0.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="416.3" y="4" width="3.4" height="60" fill="{#fff|#7d889b}"/>
    <path d="M419.7 8V62" stroke="{#c3ccd6|#4b5566}" stroke-width="0.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="450.3" y="4" width="3.4" height="60" fill="{#fff|#7d889b}"/>
    <path d="M453.7 8V62" stroke="{#c3ccd6|#4b5566}" stroke-width="0.7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M200 34H476" stroke="{#fff|#7d889b}" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M221 28l9 -14M234 56l8 -13" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>
    <path d="M255 28l9 -14M268 56l8 -13" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>
    <path d="M289 28l9 -14M302 56l8 -13" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>
    <path d="M323 28l9 -14M336 56l8 -13" stroke="#fff" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>
    <path d="M272 8V14" stroke="{#8a6038|#6b4d35}" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M264 14h16l-2.5 7h-11Z" fill="{#d0744a|#8a4a2c}"/>
    <path d="M266 16q-7 4 -6 13M269 17q-3 7 -1 16M275 17q4 7 1 15M278 16q7 4 6 12" stroke="{#4aa564|#2f7a4e}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <g transform="translate(231 80) scale(1.25)"><path d="M0 -10Q-9 -16 -10 -27Q-1 -22 0 -10M0 -10Q9 -15 11 -25Q2 -21 0 -10M0 -10Q-3 -22 1 -33Q5 -22 0 -10M0 -10Q-10 -10 -14 -17Q-5 -18 0 -10M0 -10Q9 -9 14 -15Q6 -17 0 -10" fill="{#4aa564|#2f7a4e}"/>
    <path d="M-7 -11H7L5 0H-5Z" fill="{#d0744a|#8a4a2c}"/>
    <rect x="-8" y="-13" width="16" height="3.2" fill="{#e08a5e|#9b5635}" rx="1"/>
    </g><path d="M250 52q0 -13 14 -13t14 13v13h-28Z" fill="{#d9b27c|#7d6140}"/>
    <path d="M254 63V48M259 63V43M264 63V41M269 63V43M274 63V48M251 52h26M250.5 58h27" stroke="{#a57a4e|#5b4130}" stroke-width="0.9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="248" y="63" width="32" height="6" fill="{#f6f0e2|#a5a08f}" rx="2.5"/>
    <path d="M251 69l-2 11M277 69l2 11M251 74h26" stroke="{#a57a4e|#5b4130}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="257" y="51" width="14" height="12" fill="#7fc4a4" rx="3"/>
    <ellipse cx="301" cy="61" rx="15" ry="2.6" fill="{#c99a68|#7a5a40}"/>
    <path d="M301 63v16M293 80l8 -6l8 6" stroke="{#a57a4e|#5b4130}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M296 53h8v4q0 3 -3 3h-2q-3 0 -3 -3Z" fill="#fff"/>
    <path d="M304 54.5q3 0 0 3.5" stroke="#fff" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="306" y="57.5" width="8" height="2.6" fill="#e2574c" rx="0.5"/>
    <g transform="translate(326 80) scale(1.05)"><path d="M0 -10Q-9 -16 -10 -27Q-1 -22 0 -10M0 -10Q9 -15 11 -25Q2 -21 0 -10M0 -10Q-3 -22 1 -33Q5 -22 0 -10M0 -10Q-10 -10 -14 -17Q-5 -18 0 -10M0 -10Q9 -9 14 -15Q6 -17 0 -10" fill="{#4aa564|#2f7a4e}"/>
    <path d="M-7 -11H7L5 0H-5Z" fill="{#4f86c6|#34588a}"/>
    <rect x="-8" y="-13" width="16" height="3.2" fill="{#e08a5e|#9b5635}" rx="1"/>
    </g>`,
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
