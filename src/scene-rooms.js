// ---------------------------------------------------------------------------
// The room of the picture (`room_type`): guessed from the name or the icon of the player's area, `none` for a neutral room
// Living spaces only; elsewhere (a bathroom, a garage, a garden…) the header keeps its living room.
// ---------------------------------------------------------------------------
export const MC_ROOM_TYPES = ["living", "bedroom", "kids", "kitchen", "dining", "office", "loggia", "nursery", "teen", "guest", "cinema", "games", "veranda"];

// The room type from the area's name (any language the cards speak, French and English first), else its icon.
export const MC_ROOM_NAMES = [
  [/\bl[oó]gg?i[ae]\b|loggja|lod[žz]|\blo[žđ]a\b|лод[жђ]|лођ|λ[οό]τζ/i, "loggia"],
  [/nursery|\bbaby|b[ée]b[ée]|neonat|cameretta/i, "nursery"],
  [/enfant|kids?\b|child|playroom|jeux|kinder/i, "kids"],
  [/\bado(s|lescente?s?)?\b|\bteen|jugendzimmer/i, "teen"],
  [/\bamis?\b|invit[ée]|\bguest|g[äa]stezimmer|hu[ée]sped|ospiti|logeer/i, "guest"],
  [/(sala (de |da )?|home ?)cin[eé]|home ?theat|heimkino/i, "cinema"],
  [/billard|billiard|game ?room|games room|sala (de |da )?(juegos|jogos|giochi)/i, "games"],
  [/salle [àa] manger|dining|esszimmer|comedor/i, "dining"],
  [/cuisine|kitchen|k[üu]che|cocina|cucina|keuken/i, "kitchen"],
  [/chambre|bedroom|schlafzimmer|dormitorio|camera da letto|slaapkamer/i, "bedroom"],
  [/salon|s[ée]jour|living|lounge|wohnzimmer|sala/i, "living"],
  [/bureau|office|study|b[üu]ro|despacho|ufficio/i, "office"],
  [/cin[ée]ma/i, "cinema"],
  [/v[ée]randa|conservatory|sun ?room|winter ?g[aä]rten|winter ?garden|jardin d.hiver|jard[ií]n de invierno|serre\b/i, "veranda"],
  [/balc[oó]n|balk[oó]n|\bvaranda|\baltan|erk[ée]ly|балкон|μπαλκ[οό]ν/i, "loggia"],
];
export const MC_ROOM_ICON_TYPES = [
  [/balcony/, "loggia"],
  [/baby|cradle/, "nursery"],
  [/teddy|toy|human-child/, "kids"],
  [/theater|projector/, "cinema"],
  [/billiards|bullseye/, "games"],
  [/bed/, "bedroom"],
  [/sofa|television|tv/, "living"],
  [/silverware|stove|fridge|chef|pot-steam|kitchen/, "kitchen"],
  [/table-chair|table-furniture/, "dining"],
  [/desk|laptop|monitor|briefcase/, "office"],
];
export const mcGuessRoomType = (area) => {
  if (!area) return null;
  const name = `${area.name || ""} ${area.area_id || ""}`;
  const byName = MC_ROOM_NAMES.find(([re]) => re.test(name));
  if (byName) return byName[1];
  const byIcon = area.icon && MC_ROOM_ICON_TYPES.find(([re]) => re.test(area.icon));
  return byIcon ? byIcon[1] : null;
};
// `room_type` when set (`auto` or unset: guessed), null when there is no room to tell.
export const mcRoomType = (config, area) => {
  const t = config?.room_type;
  if (t === "none" || MC_ROOM_TYPES.includes(t)) return t;
  return mcGuessRoomType(area);
};
