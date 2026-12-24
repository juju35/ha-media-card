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
  living: `<g transform="translate(-818 0)">
    <path d="M1026 30 V76 M1018 78 H1034" stroke="{#8b95a5|#7a849a}" stroke-width="2"/>
    <path d="M1016 30 L1020 18 H1032 L1036 30Z" fill="{#bfc5cf|#5d6479}"/>
    <path d="M1024 19l-2 10 M1028 19l2 10" stroke="{#ece7df|#262a33}" opacity=".65"/>
    <rect x="1060" y="76" width="130" height="4" rx="2" fill="{#bf2b2b|#f06a6a}" opacity="0.35"/>
    <rect x="1074" y="14" width="50" height="26" rx="1.5" fill="{#a48764|#5e4c3b}"/>
    <rect x="1076" y="16" width="46" height="22" fill="{#cfe0d0|#33405c}"/>
    <path d="M1078 36 L1090 26 L1098 32 L1108 22 L1120 36Z" fill="{#82ad29|#4f9028}"/>
    <circle cx="1086" cy="22" r="3" fill="{#9a5a00|#f0a43a}"/>
    <path d="M1048 48 Q1048 42 1054 42 H1144 Q1150 42 1150 48 V60 H1048Z" fill="{#9e4cbe|#683c84}"/>
    <rect x="1042" y="54" width="12" height="20" rx="4" fill="{#9e4cbe|#683c84}"/>
    <rect x="1144" y="54" width="12" height="20" rx="4" fill="{#9e4cbe|#683c84}"/>
    <rect x="1052" y="58" width="94" height="12" rx="3" fill="{#9e4cbe|#683c84}"/>
    <path d="M1099 58 V70" stroke="{#ece7df|#262a33}" stroke-width="1" opacity="0.6"/>
    <rect x="1060" y="48" width="14" height="10" rx="3" fill="{#e2bf55|#957e34}"/>
    <rect x="1124" y="48" width="14" height="10" rx="3" fill="{#6298c9|#385e81}"/>
    <path d="M1099 43V58 M1054 59H1144 M1054 66H1144 M1054 55V69 M1144 55V69" stroke="{#ece7df|#262a33}" opacity=".48"/>
    <path d="M1063 51l8 4m-8 0 8-4 M1127 51l8 4m-8 0 8-4" stroke="{#ece7df|#262a33}" opacity=".65"/>
    <g fill="none" stroke="{#e6e8eb|#d9dce1}" opacity=".65">
    <path d="M1051 52V48Q1051 45 1055 45H1143Q1147 45 1147 48V52 M1045 68V57H1051V68 M1147 68V57H1153V68 M1057 61H1096 M1102 61H1141" stroke-dasharray="2 2"/>
    <path d="M1062 53l5 -4 5 4 -5 4Z M1126 53l5 -4 5 4 -5 4Z"/>
    </g>
    <path d="M1082 50h3m-1.5 -1.5v3 M1113 50h3m-1.5 -1.5v3 M1091 54h3m-1.5 -1.5v3 M1104 54h3m-1.5 -1.5v3" stroke="{#ece7df|#262a33}" opacity=".7"/>
    <path d="M1048 70 v6 M1150 70 v6" stroke="{#a9875e|#5a4632}" stroke-width="2.4"/>
    <rect x="1164" y="64" width="34" height="4" rx="1" fill="{#a48764|#5e4c3b}"/>
    <path d="M1168 68 V76 M1194 68 V76" stroke="{#a9875e|#5a4632}" stroke-width="2"/>
    <rect x="1176" y="60" width="8" height="4" rx="1" fill="{#ec802b|#b56122}"/>
    <g transform="translate(1210 0)">
    <rect x="4" y="22" width="64" height="36" rx="2" fill="{#464c5a|#1e2126}"/>
    <rect x="7" y="25" width="58" height="30" fill="{#566079|#2a2f3a}"/>
    <rect x="0" y="62" width="72" height="14" rx="2" fill="{#a48764|#5e4c3b}"/>
    <path d="M36 62 V76" stroke="{#ece7df|#262a33}" stroke-width="1"/>
    <circle cx="28" cy="69" r="1" fill="{#8b93a1|#798295}"/>
    <circle cx="44" cy="69" r="1" fill="{#8b93a1|#798295}"/>
    <path d="M5 65h21m-16 8h19m16 -8h21m-20 8h16 M11 37l9 -9m-6 13 13 -13" stroke="{#fff|#c9d0db}" fill="none" opacity=".44"/>
    <circle cx="62" cy="56.5" r=".8" fill="{#bf2b2b|#f06a6a}"/>
    </g>
    <path d="M1166 65h9m8 1h12 M1294 73l2 -2 2 2 2 -2 2 2" stroke="{#fff|#c9d0db}" fill="none" opacity=".44"/>
    <path d="M1064 78h120" stroke="{#ece7df|#262a33}" stroke-width="2" stroke-dasharray="3 3"/>
    <path d="M1168 67h12" stroke="{#a9875e|#5a4632}" opacity=".35"/>
    </g>`,
  bedroom: `<g transform="translate(-834 0)">
    <rect x="1022" y="58" width="26" height="18" rx="2" fill="{#a48764|#5e4c3b}"/>
    <path d="M1022 66 H1048" stroke="{#ece7df|#262a33}" stroke-width="1"/>
    <path d="M1035 56 V50" stroke="{#8b95a5|#7a849a}" stroke-width="1.6"/>
    <rect x="1030" y="56" width="10" height="2" rx="1" fill="{#8b93a1|#798295}"/>
    <path d="M1029 50 L1031 42 H1039 L1041 50Z" fill="{#bfc5cf|#5d6479}"/>
    <rect x="1112" y="18" width="46" height="26" rx="1.5" fill="{#a48764|#5e4c3b}"/>
    <rect x="1114" y="20" width="42" height="22" fill="{#cfe0d0|#33405c}"/>
    <path d="M1116 40 L1128 30 L1136 36 L1146 26 L1154 40Z" fill="{#82ad29|#4f9028}"/>
    <rect x="1058" y="40" width="8" height="36" rx="2" fill="{#a48764|#5e4c3b}"/>
    <rect x="1228" y="56" width="6" height="20" rx="2" fill="{#a48764|#5e4c3b}"/>
    <rect x="1064" y="60" width="166" height="10" rx="2" fill="{#ededed|#bec4ce}"/>
    <rect x="1064" y="70" width="166" height="4" fill="{#a48764|#5e4c3b}"/>
    <path d="M1116.8 60 Q1116.8 54 1124.8 54 H1226 Q1230 54 1230 60 V68 H1116.8Z" fill="{#b9c4ec|#3b4470}"/>
    <path d="M1122.8 57H1225 M1120.8 65H1227" stroke="#fff" stroke-dasharray="3 2" opacity=".55"/>
    <rect x="1068" y="52" width="22" height="9" rx="4.5" fill="{#d8dadc|#cccfd3}" stroke="{#8b95a5|#7a849a}" stroke-width="0.6"/>
    <rect x="1074" y="49" width="22" height="9" rx="4.5" fill="{#d8dadc|#cccfd3}" stroke="{#8b95a5|#7a849a}" stroke-width="0.6"/>
    <rect x="1064" y="74" width="3" height="4" fill="{#a48764|#5e4c3b}"/>
    <rect x="1227" y="74" width="3" height="4" fill="{#a48764|#5e4c3b}"/>
    <rect x="1244" y="58" width="26" height="18" rx="2" fill="{#a48764|#5e4c3b}"/>
    <path d="M1244 66 H1270" stroke="{#ece7df|#262a33}" stroke-width="1"/>
    <path d="M1257 56 V50" stroke="{#8b95a5|#7a849a}" stroke-width="1.6"/>
    <rect x="1252" y="56" width="10" height="2" rx="1" fill="{#8b93a1|#798295}"/>
    <path d="M1251 50 L1253 42 H1261 L1263 50Z" fill="{#bfc5cf|#5d6479}"/>
    </g>`,
  kids: `<g transform="translate(-846 0)">
    <rect x="1022" y="16" width="30" height="38" rx="1.5" fill="{#a48764|#5e4c3b}"/>
    <rect x="1024" y="18" width="26" height="34" fill="{#dfeefc|#16223a}"/>
    <path d="M1031 40 l-3 6 h4 Z M1043 40 l3 6 h-4 Z" fill="{#6298c9|#385e81}"/>
    <rect x="1068" y="68" width="10" height="10" fill="{#da7363|#874a3f}"/>
    <rect x="1080" y="68" width="10" height="10" fill="{#6298c9|#385e81}"/>
    <rect x="1074" y="58" width="10" height="10" fill="{#e2bf55|#957e34}"/>
    <rect x="1100" y="58" width="34" height="20" rx="3" fill="{#6298c9|#385e81}"/>
    <rect x="1098" y="55" width="38" height="5" rx="2" fill="{#e2bf55|#957e34}"/>
    <path d="M1190 0 V10" stroke="{#8b95a5|#7a849a}" stroke-width="1.2"/>
    <path d="M1181 17 Q1190 6 1199 17Z" fill="{#bfc5cf|#5d6479}"/>
    <rect x="1150" y="40" width="8" height="36" rx="2" fill="{#a48764|#5e4c3b}"/>
    <rect x="1260" y="56" width="6" height="20" rx="2" fill="{#a48764|#5e4c3b}"/>
    <rect x="1156" y="60" width="106" height="10" rx="2" fill="{#ededed|#bec4ce}"/>
    <rect x="1156" y="70" width="106" height="4" fill="{#a48764|#5e4c3b}"/>
    <path d="M1190.8 60 Q1190.8 54 1198.8 54 H1258 Q1262 54 1262 60 V68 H1190.8Z" fill="{#f2c94c|#9a7f2a}"/>
    <path d="M1196.8 57H1257 M1194.8 65H1259" stroke="#fff" stroke-dasharray="3 2" opacity=".55"/>
    <rect x="1160" y="52" width="22" height="9" rx="4.5" fill="{#d8dadc|#cccfd3}" stroke="{#8b95a5|#7a849a}" stroke-width="0.6"/>
    <rect x="1156" y="74" width="3" height="4" fill="{#a48764|#5e4c3b}"/>
    <rect x="1259" y="74" width="3" height="4" fill="{#a48764|#5e4c3b}"/>
    <path d="M1284 36 l2.4 5 5.4 0.6 -4 3.6 1.2 5.3 -5 -2.8 -5 2.8 1.2 -5.3 -4 -3.6 5.4 -0.6z" fill="{#bfc5cf|#5d6479}"/>
    </g>`,
  kitchen: `<g transform="translate(-838 0)">
    <rect x="960" y="20" width="290" height="20" fill="{#ccd6db|#343c43}"/>
    <path d="M1036 20 V40" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <path d="M1048 20 V40" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <path d="M1060 20 V40" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <path d="M1072 20 V40" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <path d="M1084 20 V40" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <path d="M1096 20 V40" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <path d="M1108 20 V40" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <path d="M1120 20 V40" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <path d="M1132 20 V40" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <path d="M1144 20 V40" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <path d="M1156 20 V40" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <path d="M1168 20 V40" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <path d="M1180 20 V40" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <path d="M1192 20 V40" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <path d="M1204 20 V40" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <path d="M1216 20 V40" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <path d="M1228 20 V40" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <path d="M1240 20 V40" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <path d="M960 30 H1250" stroke="{#8b95a5|#7a849a}" stroke-width="0.5" opacity="0.35"/>
    <rect x="960" y="3" width="90" height="17" rx="2" fill="{#e6e5e1|#42495a}" stroke="{#8b95a5|#7a849a}"/>
    <rect x="1150" y="3" width="100" height="17" rx="2" fill="{#e6e5e1|#42495a}" stroke="{#8b95a5|#7a849a}"/>
    <path d="M1200 3 V20" stroke="{#8b95a5|#7a849a}"/>
    <path d="M1195 13 V17 M1205 13 V17" stroke="{#8b95a5|#7a849a}" stroke-width="1.6"/>
    <rect x="964" y="20" width="82" height="2" fill="{#8b95a5|#7a849a}"/>
    <rect x="1154" y="20" width="92" height="2" fill="{#8b95a5|#7a849a}"/>
    <path d="M1086 0 V6 H1114 V0Z M1074 17 L1086 6 H1114 L1126 17Z" fill="{#8b93a1|#798295}"/>
    <rect x="1072" y="17" width="56" height="3" rx="1" fill="{#8b93a1|#798295}"/>
    <g>
    <path d="M1100 11.5 l-4 -2.6 M1100 11.5 l4 -2.6 M1100 11.5 v4.4" stroke="{#f7f5f1|#3a4256}" stroke-width="1.4"/>
    </g>
    <path d="M1084 33 H1116 V37 Q1116 39 1114 39 H1086 Q1084 39 1084 37Z" fill="{#464c5a|#1e2126}"/>
    <path d="M1116 34 H1128" stroke="{#3a4152|#11141a}" stroke-width="2.4"/>
    <path d="M1170 38 V29 Q1170 25 1176 25 H1180 V28" fill="none" stroke="{#8b95a5|#7a849a}" stroke-width="2"/>
    <rect x="1002" y="44" width="36" height="34" fill="{#566079|#2a2f3a}"/>
    <rect x="1038" y="44" width="36" height="34" fill="{#e6e5e1|#42495a}" stroke="{#8b95a5|#7a849a}"/>
    <path d="M1038 55 H1074 M1038 66 H1074" stroke="{#8b95a5|#7a849a}" stroke-width=".8"/>
    <path d="M1051 49 H1061 M1051 60 H1061 M1051 71 H1061" stroke="{#8b95a5|#7a849a}" stroke-width="1.6"/>
    <rect x="1076" y="44" width="48" height="34" fill="{#464c5a|#1e2126}"/>
    <circle cx="1083" cy="48" r="1.4" fill="{#8b95a5|#7a849a}"/>
    <circle cx="1117" cy="48" r="1.4" fill="{#8b95a5|#7a849a}"/>
    <rect x="1080" y="55" width="40" height="19" rx="1.5" fill="{#566079|#2a2f3a}" opacity="1"/>
    <path d="M1082 52.5 H1118" stroke="{#8b95a5|#7a849a}" stroke-width="1.6"/>
    <path d="M1082 64.5 H1118" stroke="{#8b95a5|#7a849a}" stroke-width=".8"/>
    <rect x="1126" y="44" width="40" height="34" fill="{#e6e5e1|#42495a}" stroke="{#8b95a5|#7a849a}"/>
    <path d="M1146 44 V78" stroke="{#8b95a5|#7a849a}"/>
    <path d="M1142 49 V56 M1150 49 V56" stroke="{#8b95a5|#7a849a}" stroke-width="1.6"/>
    <rect x="1168" y="44" width="40" height="34" fill="{#e6e5e1|#42495a}" stroke="{#8b95a5|#7a849a}"/>
    <path d="M1188 44 V78" stroke="{#8b95a5|#7a849a}"/>
    <path d="M1184 49 V56 M1192 49 V56" stroke="{#8b95a5|#7a849a}" stroke-width="1.6"/>
    <rect x="1210" y="44" width="40" height="34" fill="{#e6e5e1|#42495a}" stroke="{#8b95a5|#7a849a}"/>
    <path d="M1210 55 H1250 M1210 66 H1250" stroke="{#8b95a5|#7a849a}" stroke-width=".8"/>
    <path d="M1225 49 H1235 M1225 60 H1235 M1225 71 H1235" stroke="{#8b95a5|#7a849a}" stroke-width="1.6"/>
    <rect x="960" y="40" width="292" height="4" rx="1" fill="{#a48764|#5e4c3b}"/>
    <rect x="1076" y="39" width="48" height="2" fill="{#3a4152|#11141a}"/>
    <rect x="1162" y="38" width="30" height="3" rx="1" fill="{#8b93a1|#798295}"/>
    <rect x="1262" y="8" width="42" height="70" rx="3" fill="{#e6e5e1|#42495a}" stroke="{#8b95a5|#7a849a}"/>
    <path d="M1262 32 H1304" stroke="{#8b95a5|#7a849a}"/>
    <path d="M1268 16 V26 M1268 38 V52" stroke="{#8b95a5|#7a849a}" stroke-width="2"/>
    <path d="M1268 78 v4 M1298 78 v4" stroke="{#8b95a5|#7a849a}" stroke-width="2"/>
    </g>`,
  dining: `<g transform="translate(-880 0)">
    <path d="M1170 0 V16" stroke="{#8b95a5|#7a849a}" stroke-width="1.2"/>
    <path d="M1161 23 Q1170 12 1179 23Z" fill="{#bfc5cf|#5d6479}"/>
    <path d="M1106 78 V46" stroke="{#a9875e|#5a4632}" stroke-width="3"/>
    <path d="M1106 62 H1122 V78" fill="none" stroke="{#a9875e|#5a4632}" stroke-width="3"/>
    <path d="M1234 78 V46" stroke="{#a9875e|#5a4632}" stroke-width="3"/>
    <path d="M1234 62 H1218 V78" fill="none" stroke="{#a9875e|#5a4632}" stroke-width="3"/>
    <rect x="1112" y="56" width="116" height="4" rx="1" fill="{#a48764|#5e4c3b}"/>
    <path d="M1120 60 V78 M1220 60 V78" stroke="{#a9875e|#5a4632}" stroke-width="3.2"/>
    <rect x="1150" y="52" width="10" height="4" rx="1" fill="{#d8dadc|#cccfd3}"/>
    <rect x="1180" y="52" width="10" height="4" rx="1" fill="{#d8dadc|#cccfd3}"/>
    <path d="M1168 56 V46" stroke="{#e6e8eb|#d9dce1}" stroke-width="2.4"/>
    <path d="M1166.5 46 Q1168 42 1169.5 46Z" fill="{#8b95a5|#7a849a}"/>
    <rect x="1264" y="66" width="12" height="12" rx="2" fill="{#ec802b|#b56122}"/>
    <g fill="{#82ad29|#4f9028}">
    <ellipse cx="1265" cy="60" rx="4" ry="7" transform="rotate(-20 1265 60)"/>
    <ellipse cx="1275" cy="60" rx="4" ry="7" transform="rotate(20 1275 60)"/>
    <ellipse cx="1270" cy="56" rx="3.5" ry="8"/>
    </g>
    <path transform="translate(1270 78)" d="M-6 -10H6 M0 -13V-26 M-3 -13L-7 -22 M3 -13L7 -22" stroke="#fff" opacity=".45"/>
    </g>`,
  office: `<g transform="translate(-836 0)">
    <rect x="1104" y="8" width="40" height="13" rx="3" fill="{#464c5a|#1e2126}"/>
    <text x="1124" y="17.5" font-size="7.5" font-weight="700" text-anchor="middle" fill="{#8b95a5|#7a849a}" font-family="inherit">ON AIR</text>
    <rect x="1072" y="30" width="48" height="28" rx="2" fill="{#464c5a|#1e2126}"/>
    <rect x="1075" y="33" width="42" height="21" fill="{#566079|#2a2f3a}"/>
    <rect x="1126" y="30" width="48" height="28" rx="2" fill="{#464c5a|#1e2126}"/>
    <rect x="1129" y="33" width="42" height="21" fill="{#566079|#2a2f3a}"/>
    <path d="M1096 58 V62 M1150 58 V62" stroke="{#3a4152|#11141a}" stroke-width="2.4"/>
    <rect x="1060" y="62" width="150" height="4" rx="1" fill="{#a48764|#5e4c3b}"/>
    <path d="M1064 66 V78 M1206 66 V78" stroke="{#a9875e|#5a4632}" stroke-width="3"/>
    <path d="M1194 62 V56" stroke="{#8b95a5|#7a849a}" stroke-width="1.6"/>
    <rect x="1189" y="62" width="10" height="2" rx="1" fill="{#8b93a1|#798295}"/>
    <path d="M1188 56 L1190 48 H1198 L1200 56Z" fill="{#bfc5cf|#5d6479}"/>
    <rect x="1108" y="59" width="32" height="3" rx="1.5" fill="{#8b93a1|#798295}"/>
    <path d="M1218 42 Q1218 36 1226 36 H1232 Q1238 36 1238 42 V62 H1218Z" fill="{#464c5a|#1e2126}"/>
    <rect x="1214" y="62" width="28" height="5" rx="2" fill="{#464c5a|#1e2126}"/>
    <path d="M1228 67 V76 M1218 78 H1238" stroke="{#8b95a5|#7a849a}" stroke-width="2.4"/>
    <rect x="1264" y="66" width="12" height="12" rx="2" fill="{#ec802b|#b56122}"/>
    <g fill="{#82ad29|#4f9028}">
    <ellipse cx="1265" cy="60" rx="4" ry="7" transform="rotate(-20 1265 60)"/>
    <ellipse cx="1275" cy="60" rx="4" ry="7" transform="rotate(20 1275 60)"/>
    <ellipse cx="1270" cy="56" rx="3.5" ry="8"/>
    </g>
    <path transform="translate(1270 78)" d="M-6 -10H6 M0 -13V-26 M-3 -13L-7 -22 M3 -13L7 -22" stroke="#fff" opacity=".45"/>
    </g>`,
  loggia: `<g transform="translate(-794 0)">
    <g transform="translate(865 0)">
    <path d="M100 8H430L412 17H118Z" fill="{#a48764|#5e4c3b}"/>
    <path d="M103 8L119 17V79H103ZM427 8L411 17V79H427Z" fill="{#bfc2c7|#3b404a}"/>
    <path stroke="{#425974|#7b8fa8}" stroke-width="1.5" d="M121 51v28 M133 51v28 M145 51v28 M157 51v28 M169 51v28 M181 51v28 M193 51v28 M205 51v28 M217 51v28 M229 51v28 M241 51v28 M253 51v28 M265 51v28 M277 51v28 M289 51v28 M301 51v28 M313 51v28 M325 51v28 M337 51v28 M349 51v28 M361 51v28 M373 51v28 M385 51v28 M397 51v28 M409 51v28"/>
    <path d="M116 51H414M115 76H412" stroke="{#425974|#7b8fa8}" stroke-width="3"/>
    <rect x="97" width="336" height="9" fill="{#e6e5e1|#42495a}"/>
    <path d="M97 9h336" stroke="#78634b"/>
    <path d="M119 15q68 27 144 0 75 28 148 0" fill="none" stroke="#644937"/>
    <g transform="translate(133 19)">
    <path d="M0 -5v4" stroke="#583929" stroke-width="2"/>
    <circle r="2.6" fill="{#c9d0db|#59627a}"/>
    </g>
    <g transform="translate(157 27.23)">
    <path d="M0 -5v4" stroke="#583929" stroke-width="2"/>
    <circle r="2.6" fill="{#c9d0db|#59627a}"/>
    </g>
    <g transform="translate(184 32.31)">
    <path d="M0 -5v4" stroke="#583929" stroke-width="2"/>
    <circle r="2.6" fill="{#c9d0db|#59627a}"/>
    </g>
    <g transform="translate(211 32.31)">
    <path d="M0 -5v4" stroke="#583929" stroke-width="2"/>
    <circle r="2.6" fill="{#c9d0db|#59627a}"/>
    </g>
    <g transform="translate(237 27.23)">
    <path d="M0 -5v4" stroke="#583929" stroke-width="2"/>
    <circle r="2.6" fill="{#c9d0db|#59627a}"/>
    </g>
    <g transform="translate(263 19)">
    <path d="M0 -5v4" stroke="#583929" stroke-width="2"/>
    <circle r="2.6" fill="{#c9d0db|#59627a}"/>
    </g>
    <g transform="translate(289 27.23)">
    <path d="M0 -5v4" stroke="#583929" stroke-width="2"/>
    <circle r="2.6" fill="{#c9d0db|#59627a}"/>
    </g>
    <g transform="translate(316 32.31)">
    <path d="M0 -5v4" stroke="#583929" stroke-width="2"/>
    <circle r="2.6" fill="{#c9d0db|#59627a}"/>
    </g>
    <g transform="translate(342 32.31)">
    <path d="M0 -5v4" stroke="#583929" stroke-width="2"/>
    <circle r="2.6" fill="{#c9d0db|#59627a}"/>
    </g>
    <g transform="translate(369 27.23)">
    <path d="M0 -5v4" stroke="#583929" stroke-width="2"/>
    <circle r="2.6" fill="{#c9d0db|#59627a}"/>
    </g>
    <rect x="176" y="78" width="184" height="6" rx="3" fill="{#ec802b|#b56122}"/>
    <path d="M182 81h171" stroke="#ffddb7" stroke-dasharray="3 3"/>
    <g transform="translate(176 0) scale(1 1)">
    <path d="M8 71L5 80M49 71L52 80" stroke="{#a9875e|#5a4632}" stroke-width="4"/>
    <rect y="42" width="55" height="32" rx="10" fill="{#9e4cbe|#683c84}"/>
    <rect x="7" y="60" width="48" height="11" rx="5" fill="{#9e4cbe|#683c84}" stroke="#d392ca"/>
    <rect y="53" width="10" height="21" rx="4" fill="{#9e4cbe|#683c84}"/>
    <rect x="15" y="47" width="19" height="15" rx="4" fill="#03b19f" transform="rotate(-10 24 54)"/>
    <path d="M18 55l5 -5 7 3 -5 6Z" fill="none" stroke="#fff" opacity=".7"/>
    </g>
    <g transform="translate(359 0) scale(-1 1)">
    <path d="M8 71L5 80M49 71L52 80" stroke="{#a9875e|#5a4632}" stroke-width="4"/>
    <rect y="42" width="55" height="32" rx="10" fill="{#9e4cbe|#683c84}"/>
    <rect x="7" y="60" width="48" height="11" rx="5" fill="{#9e4cbe|#683c84}" stroke="#d392ca"/>
    <rect y="53" width="10" height="21" rx="4" fill="{#9e4cbe|#683c84}"/>
    <rect x="15" y="47" width="19" height="15" rx="4" fill="{#e2bf55|#957e34}" transform="rotate(-10 24 54)"/>
    <path d="M18 55l5 -5 7 3 -5 6Z" fill="none" stroke="#fff" opacity=".7"/>
    </g>
    <path d="M267 64v14m-11 0h22" stroke="{#425974|#7b8fa8}" stroke-width="3"/>
    <rect x="242" y="62" width="51" height="5" rx="2" fill="{#a48764|#5e4c3b}"/>
    <path d="M252 56h9v6h-9ZM275 56h9v6h-9Z" fill="{#ededed|#bec4ce}"/>
    <path d="M261 57q6 0 0 4m14 -4q-6 0 0 4" fill="none" stroke="{#fff|#c9d0db}"/>
    <rect x="149" y="67" width="12" height="12" rx="2" fill="{#ec802b|#b56122}"/>
    <g fill="{#82ad29|#4f9028}">
    <ellipse cx="150" cy="61" rx="4" ry="7" transform="rotate(-20 150 61)"/>
    <ellipse cx="160" cy="61" rx="4" ry="7" transform="rotate(20 160 61)"/>
    <ellipse cx="155" cy="57" rx="3.5" ry="8"/>
    </g>
    <path transform="translate(155 79)" d="M-6 -10H6 M0 -13V-26 M-3 -13L-7 -22 M3 -13L7 -22" stroke="#fff" opacity=".45"/>
    <rect x="372" y="67" width="12" height="12" rx="2" fill="{#ec802b|#b56122}"/>
    <g fill="{#82ad29|#4f9028}">
    <ellipse cx="373" cy="61" rx="4" ry="7" transform="rotate(-20 373 61)"/>
    <ellipse cx="383" cy="61" rx="4" ry="7" transform="rotate(20 383 61)"/>
    <ellipse cx="378" cy="57" rx="3.5" ry="8"/>
    </g>
    <path transform="translate(378 79)" d="M-6 -10H6 M0 -13V-26 M-3 -13L-7 -22 M3 -13L7 -22" stroke="#fff" opacity=".45"/>
    <g fill="{#82ad29|#4f9028}">
    <ellipse cx="391" cy="61" rx="4" ry="7" transform="rotate(-20 391 61)"/>
    </g>
    <g transform="translate(132 79) scale(1.46) translate(-132 -79)">
    <rect x="126" y="67" width="12" height="12" rx="2" fill="{#ec802b|#b56122}"/>
    <g fill="{#82ad29|#4f9028}">
    <ellipse cx="127" cy="61" rx="4" ry="7" transform="rotate(-20 127 61)"/>
    <ellipse cx="137" cy="61" rx="4" ry="7" transform="rotate(20 137 61)"/>
    <ellipse cx="132" cy="57" rx="3.5" ry="8"/>
    </g>
    <path transform="translate(132 79)" d="M-6 -10H6 M0 -13V-26 M-3 -13L-7 -22 M3 -13L7 -22" stroke="#fff" opacity=".45"/>
    </g>
    </g>
    </g>`,
  nursery: `<g transform="translate(-844 0)">
    <g fill="{#e5bfc8|#6c4c57}" opacity="0.9">
    <circle cx="1240" cy="20" r="3"/>
    </g>
    <path d="M1126 0 V10" stroke="{#8b95a5|#7a849a}" stroke-width="1"/>
    <g>
    <path d="M1106 12 H1146 M1106 12 V24 M1126 12 V28 M1146 12 V22" stroke="{#8b95a5|#7a849a}" stroke-width="1" fill="none"/>
    <circle cx="1106" cy="27" r="3.5" fill="{#9a5a00|#f0a43a}"/>
    <path d="M1126 28 l3 5 h-6z" fill="{#08707f|#3cc3d9}"/>
    <path d="M1146 22 q4 2 0 7 q-4 -3 0 -7z" fill="{#e5bfc8|#6c4c57}"/>
    </g>
    <rect x="1068" y="44" width="5" height="34" rx="2" fill="{#d8dadc|#cccfd3}"/>
    <rect x="1180" y="44" width="5" height="34" rx="2" fill="{#d8dadc|#cccfd3}"/>
    <rect x="1072" y="62" width="108" height="8" rx="2" fill="{#e5bfc8|#6c4c57}"/>
    <path d="M1072 50 H1180" stroke="{#e6e8eb|#d9dce1}" stroke-width="3"/>
    <path d="M1072 74 H1180" stroke="{#e6e8eb|#d9dce1}" stroke-width="3"/>
    <path d="M1076 52 V74" stroke="{#e6e8eb|#d9dce1}" stroke-width="2.4"/>
    <path d="M1084 52 V74" stroke="{#e6e8eb|#d9dce1}" stroke-width="2.4"/>
    <path d="M1092 52 V74" stroke="{#e6e8eb|#d9dce1}" stroke-width="2.4"/>
    <path d="M1100 52 V74" stroke="{#e6e8eb|#d9dce1}" stroke-width="2.4"/>
    <path d="M1108 52 V74" stroke="{#e6e8eb|#d9dce1}" stroke-width="2.4"/>
    <path d="M1116 52 V74" stroke="{#e6e8eb|#d9dce1}" stroke-width="2.4"/>
    <path d="M1124 52 V74" stroke="{#e6e8eb|#d9dce1}" stroke-width="2.4"/>
    <path d="M1132 52 V74" stroke="{#e6e8eb|#d9dce1}" stroke-width="2.4"/>
    <path d="M1140 52 V74" stroke="{#e6e8eb|#d9dce1}" stroke-width="2.4"/>
    <path d="M1148 52 V74" stroke="{#e6e8eb|#d9dce1}" stroke-width="2.4"/>
    <path d="M1156 52 V74" stroke="{#e6e8eb|#d9dce1}" stroke-width="2.4"/>
    <path d="M1164 52 V74" stroke="{#e6e8eb|#d9dce1}" stroke-width="2.4"/>
    <path d="M1172 52 V74" stroke="{#e6e8eb|#d9dce1}" stroke-width="2.4"/>
    <ellipse cx="1150" cy="61" rx="18" ry="5" fill="{#d8dadc|#cccfd3}" opacity="0.85"/>
    <circle cx="1096" cy="58" r="5" fill="{#d8dadc|#cccfd3}"/>
    <rect x="1208" y="54" width="44" height="22" rx="2" fill="{#d8dadc|#cccfd3}" stroke="{#8b95a5|#7a849a}" stroke-width="0.8"/>
    <path d="M1208 65 H1252" stroke="{#8b95a5|#7a849a}" stroke-width="0.6"/>
    <path d="M1222 54 Q1222 38 1230 38 Q1238 38 1238 54Z" fill="{#c9d0db|#59627a}"/>
    <g fill="{#a48764|#5e4c3b}">
    <circle cx="1278" cy="70" r="7"/>
    <circle cx="1278" cy="58" r="5.5"/>
    <circle cx="1273.5" cy="53.5" r="2.2"/>
    <circle cx="1282.5" cy="53.5" r="2.2"/>
    </g>
    <circle cx="1278" cy="70" r="3.5" fill="{#e5bfc8|#6c4c57}"/>
    </g>`,
  teen: `<g transform="translate(-812 0)">
    <path d="M1220 0 V8" stroke="{#8b95a5|#7a849a}" stroke-width="1.2"/>
    <path d="M1211 15 Q1220 4 1229 15Z" fill="{#bfc5cf|#5d6479}"/>
    <rect x="982" y="18" width="28" height="38" rx="1.5" fill="{#a48764|#5e4c3b}"/>
    <rect x="1046" y="26" width="56" height="32" rx="2" fill="{#464c5a|#1e2126}"/>
    <rect x="1049" y="29" width="50" height="24" fill="{#566079|#2a2f3a}"/>
    <path d="M1074 58 V62 M1066 62 H1082" stroke="{#3a4152|#11141a}" stroke-width="2.4"/>
    <rect x="1110" y="38" width="16" height="24" rx="2" fill="{#464c5a|#1e2126}"/>
    <circle cx="1118" cy="44" r="1.6" fill="{#8b95a5|#7a849a}"/>
    <path d="M1113 52 H1123" stroke="{#566079|#2a2f3a}" stroke-width="2"/>
    <rect x="1036" y="62" width="94" height="4" rx="1" fill="{#a48764|#5e4c3b}"/>
    <path d="M1040 66 V78 M1126 66 V78" stroke="{#a9875e|#5a4632}" stroke-width="3"/>
    <rect x="1054" y="60" width="30" height="3" rx="1.5" fill="{#8b93a1|#798295}"/>
    <path d="M1150 40 Q1150 34 1158 34 H1164 Q1170 34 1170 40 V62 H1150Z" fill="{#7062ca|#50469a}"/>
    <rect x="1146" y="62" width="28" height="5" rx="2" fill="{#7062ca|#50469a}"/>
    <path d="M1160 67 V76 M1150 78 H1170" stroke="{#8b95a5|#7a849a}" stroke-width="2.4"/>
    <rect x="1196" y="40" width="8" height="36" rx="2" fill="{#a48764|#5e4c3b}"/>
    <rect x="1202" y="60" width="82" height="10" rx="2" fill="{#ededed|#bec4ce}"/>
    <rect x="1202" y="70" width="82" height="4" fill="{#a48764|#5e4c3b}"/>
    <path d="M1229.6 60 Q1229.6 54 1237.6 54 H1280 Q1284 54 1284 60 V68 H1229.6Z" fill="{#6b5bd6|#4a3fa0}"/>
    <path d="M1235.6 57H1279 M1233.6 65H1281" stroke="#fff" stroke-dasharray="3 2" opacity=".55"/>
    <rect x="1206" y="52" width="22" height="9" rx="4.5" fill="{#d8dadc|#cccfd3}" stroke="{#8b95a5|#7a849a}" stroke-width="0.6"/>
    <rect x="1202" y="74" width="3" height="4" fill="{#a48764|#5e4c3b}"/>
    <path d="M1260 52 a6 6 0 0 1 12 0" fill="none" stroke="{#3a4152|#11141a}" stroke-width="2"/>
    <rect x="1258" y="51" width="4" height="6" rx="1.5" fill="{#464c5a|#1e2126}"/>
    <rect x="1270" y="51" width="4" height="6" rx="1.5" fill="{#464c5a|#1e2126}"/>
    </g>`,
  guest: `<g transform="translate(-886 0)">
    <rect x="1080" y="58" width="24" height="18" rx="2" fill="{#a48764|#5e4c3b}"/>
    <path d="M1092 56 V50" stroke="{#8b95a5|#7a849a}" stroke-width="1.6"/>
    <rect x="1087" y="56" width="10" height="2" rx="1" fill="{#8b93a1|#798295}"/>
    <path d="M1086 50 L1088 42 H1096 L1098 50Z" fill="{#bfc5cf|#5d6479}"/>
    <rect x="1150" y="20" width="40" height="24" rx="1.5" fill="{#a48764|#5e4c3b}"/>
    <rect x="1152" y="22" width="36" height="20" fill="{#d7e6f4|#2b3a4f}"/>
    <path d="M1154 40 Q1170 26 1186 40Z" fill="{#2459bd|#79a6f6}" opacity="0.5"/>
    <rect x="1110" y="40" width="8" height="36" rx="2" fill="{#a48764|#5e4c3b}"/>
    <rect x="1244" y="56" width="6" height="20" rx="2" fill="{#a48764|#5e4c3b}"/>
    <rect x="1116" y="60" width="130" height="10" rx="2" fill="{#ededed|#bec4ce}"/>
    <rect x="1116" y="70" width="130" height="4" fill="{#a48764|#5e4c3b}"/>
    <path d="M1158 60 Q1158 54 1166 54 H1242 Q1246 54 1246 60 V68 H1158Z" fill="{#c9dccb|#34483a}"/>
    <path d="M1164 57H1241 M1162 65H1243" stroke="#fff" stroke-dasharray="3 2" opacity=".55"/>
    <rect x="1120" y="52" width="22" height="9" rx="4.5" fill="{#d8dadc|#cccfd3}" stroke="{#8b95a5|#7a849a}" stroke-width="0.6"/>
    <rect x="1126" y="49" width="22" height="9" rx="4.5" fill="{#d8dadc|#cccfd3}" stroke="{#8b95a5|#7a849a}" stroke-width="0.6"/>
    <rect x="1116" y="74" width="3" height="4" fill="{#a48764|#5e4c3b}"/>
    <rect x="1243" y="74" width="3" height="4" fill="{#a48764|#5e4c3b}"/>
    <rect x="1200" y="50" width="22" height="5" rx="2" fill="{#65b1bf|#376f79}"/>
    <rect x="1272" y="66" width="12" height="12" rx="2" fill="{#ec802b|#b56122}"/>
    <g fill="{#82ad29|#4f9028}">
    <ellipse cx="1273" cy="60" rx="4" ry="7" transform="rotate(-20 1273 60)"/>
    <ellipse cx="1283" cy="60" rx="4" ry="7" transform="rotate(20 1283 60)"/>
    <ellipse cx="1278" cy="56" rx="3.5" ry="8"/>
    </g>
    <path transform="translate(1278 78)" d="M-6 -10H6 M0 -13V-26 M-3 -13L-7 -22 M3 -13L7 -22" stroke="#fff" opacity=".45"/>
    </g>`,
  cinema: `<g transform="translate(-822 0)">
    <path d="M1040 4 H1250" stroke="{#8b95a5|#7a849a}" stroke-width="2"/>
    <path d="M1040 4 Q1052 40 1044 72 H1066 V4Z" fill="{#974050|#5e2a35}"/>
    <path d="M1250 4 Q1238 40 1246 72 H1224 V4Z" fill="{#974050|#5e2a35}"/>
    <rect x="1068" y="10" width="154" height="44" fill="{#566079|#2a2f3a}"/>
    <rect x="1066" y="8" width="158" height="3" fill="{#464c5a|#1e2126}"/>
    <rect x="1010" y="40" width="16" height="32" rx="2" fill="{#464c5a|#1e2126}"/>
    <circle cx="1018" cy="50" r="4" fill="{#5e667b|#343842}"/>
    <circle cx="1018" cy="63" r="5" fill="{#5e667b|#343842}"/>
    <path d="M1096 56 Q1096 50 1102 50 H1116 Q1122 50 1122 56 V70 H1096Z" fill="{#7c3b49|#532a34}"/>
    <rect x="1093" y="64" width="32" height="10" rx="3" fill="{#7c3b49|#532a34}"/>
    <rect x="1098" y="74" width="4" height="4" fill="{#464c5a|#1e2126}"/>
    <rect x="1116" y="74" width="4" height="4" fill="{#464c5a|#1e2126}"/>
    <path d="M1134 56 Q1134 50 1140 50 H1154 Q1160 50 1160 56 V70 H1134Z" fill="{#7c3b49|#532a34}"/>
    <rect x="1131" y="64" width="32" height="10" rx="3" fill="{#7c3b49|#532a34}"/>
    <rect x="1136" y="74" width="4" height="4" fill="{#464c5a|#1e2126}"/>
    <rect x="1154" y="74" width="4" height="4" fill="{#464c5a|#1e2126}"/>
    <path d="M1172 56 Q1172 50 1178 50 H1192 Q1198 50 1198 56 V70 H1172Z" fill="{#7c3b49|#532a34}"/>
    <rect x="1169" y="64" width="32" height="10" rx="3" fill="{#7c3b49|#532a34}"/>
    <rect x="1174" y="74" width="4" height="4" fill="{#464c5a|#1e2126}"/>
    <rect x="1192" y="74" width="4" height="4" fill="{#464c5a|#1e2126}"/>
    </g>`,
  games: `<g transform="translate(-844 0)">
    <path d="M1110 0 V14 M1160 0 V14" stroke="{#8b95a5|#7a849a}" stroke-width="1"/>
    <path d="M1100 20 Q1102 14 1110 14 H1160 Q1168 14 1170 20Z" fill="{#bfc5cf|#5d6479}"/>
    <rect x="1100" y="19" width="70" height="2" fill="{#8b93a1|#798295}"/>
    <rect x="1070" y="54" width="130" height="6" rx="2" fill="{#a48764|#5e4c3b}"/>
    <rect x="1074" y="54" width="122" height="3" fill="{#3c8a5f|#295e42}"/>
    <path d="M1078 60 L1080 78 M1192 60 L1190 78" stroke="{#a9875e|#5a4632}" stroke-width="5"/>
    <rect x="1086" y="60" width="98" height="6" fill="{#a48764|#5e4c3b}" opacity="0.7"/>
    <circle cx="1110" cy="51.5" r="2.6" fill="{#d8dadc|#cccfd3}"/>
    <circle cx="1146" cy="51.5" r="2.6" fill="{#bf2b2b|#f06a6a}"/>
    <circle cx="1152" cy="51.5" r="2.6" fill="{#9a5a00|#f0a43a}"/>
    <circle cx="1158" cy="51.5" r="2.6" fill="{#464c5a|#1e2126}"/>
    <path d="M1066 30 L1088 52" stroke="{#a9875e|#5a4632}" stroke-width="1.8" stroke-linecap="round"/>
    <rect x="1222" y="24" width="64" height="36" rx="2" fill="{#464c5a|#1e2126}"/>
    <rect x="1225" y="27" width="58" height="30" fill="{#566079|#2a2f3a}"/>
    <rect x="1230" y="66" width="48" height="8" rx="2" fill="{#a48764|#5e4c3b}"/>
    <rect x="1244" y="62" width="20" height="4" rx="1.5" fill="{#d8dadc|#cccfd3}"/>
    <circle cx="1260" cy="64" r="1" fill="{#8b95a5|#7a849a}"/>
    <path d="M1206 78 Q1204 62 1216 62 Q1226 62 1226 78Z" fill="{#6298c9|#385e81}"/>
    <path d="M1290 78 Q1288 62 1300 62 Q1310 62 1310 78Z" fill="{#da7363|#874a3f}"/>
    </g>`,
  veranda: `<g transform="translate(-844 -6)">
    <rect x="1290" y="10" width="40" height="76" fill="{#345574|#183456}"/>
    <rect x="1300" y="40" width="20" height="46" fill="#03b19f"/>
    <polygon points="1060,30 1290,14 1290,86 1060,86" fill="{#e7f1fa|#24324a}" opacity="0.65"/>
    <path d="M1060 30 L1290 14 M1060 30 V86 M1117 26 V86 M1175 22 V86 M1232 18 V86 M1060 56 H1290" fill="none" stroke="{#f7f5f1|#3a4256}" stroke-width="3"/>
    <path d="M1060 30 L1290 14" stroke="{#8b95a5|#7a849a}" stroke-width="1"/>
    <path d="M1146 24 V36 M1204 20 V32" stroke="{#8b95a5|#7a849a}" stroke-width="1"/>
    <circle cx="1146" cy="39" r="3.6" fill="{#bfc5cf|#5d6479}"/>
    <circle cx="1204" cy="35" r="3.6" fill="{#bfc5cf|#5d6479}"/>
    <path d="M1260 16 V28" stroke="{#8b95a5|#7a849a}" stroke-width="1.4"/>
    <g>
    <path d="M1246 28 H1274" stroke="{#a9875e|#5a4632}" stroke-width="3" stroke-linecap="round"/>
    </g>
    <circle cx="1260" cy="28" r="2.4" fill="{#8b93a1|#798295}"/>
    <path d="M1150 60 Q1150 54 1156 54 H1176 Q1182 54 1182 60 V68 H1150Z" fill="{#5b9bd5|#2f5a82}"/>
    <rect x="1144" y="66" width="44" height="8" rx="3" fill="{#5b9bd5|#2f5a82}"/>
    <path d="M1148 74 V82 M1184 74 V82" stroke="{#a9875e|#5a4632}" stroke-width="2.4"/>
    <rect x="1196" y="70" width="20" height="3" rx="1" fill="{#a48764|#5e4c3b}"/>
    <path d="M1206 73 V82" stroke="{#a9875e|#5a4632}" stroke-width="2"/>
    <rect x="1084" y="70" width="12" height="12" rx="2" fill="{#ec802b|#b56122}"/>
    <g fill="{#82ad29|#4f9028}">
    <ellipse cx="1085" cy="64" rx="4" ry="7" transform="rotate(-20 1085 64)"/>
    <ellipse cx="1095" cy="64" rx="4" ry="7" transform="rotate(20 1095 64)"/>
    <ellipse cx="1090" cy="60" rx="3.5" ry="8"/>
    </g>
    <path transform="translate(1090 82)" d="M-6 -10H6 M0 -13V-26 M-3 -13L-7 -22 M3 -13L7 -22" stroke="#fff" opacity=".45"/>
    <rect x="1234" y="70" width="12" height="12" rx="2" fill="{#ec802b|#b56122}"/>
    <g fill="{#82ad29|#4f9028}">
    <ellipse cx="1235" cy="64" rx="4" ry="7" transform="rotate(-20 1235 64)"/>
    <ellipse cx="1245" cy="64" rx="4" ry="7" transform="rotate(20 1245 64)"/>
    <ellipse cx="1240" cy="60" rx="3.5" ry="8"/>
    </g>
    <path transform="translate(1240 82)" d="M-6 -10H6 M0 -13V-26 M-3 -13L-7 -22 M3 -13L7 -22" stroke="#fff" opacity=".45"/>
    <path transform="translate(1033 86)" fill="{#7aaf38|#3f6c2f}" d="M-7 0l-3 -4 5 2 -1 -5 4 5 3 -6 1 6 6 -4 -3 6Z M12 0l-2 -3 4 2 2 -4 1 4 4 -2 -2 3Z"/>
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
