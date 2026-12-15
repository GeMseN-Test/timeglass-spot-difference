// The 32 differences: 8 per scene. Four are visible in both moments,
// two only before the time shift, two only after it. Panel-local coords.
export const DIFFERENCES = [
  // Scene 1 — The Morning Bakery
  { id: "bak-clock", scene: 0, x: 330, y: 78, r: 40, when: "both", name: "Clock hands disagree" },
  { id: "bak-jar", scene: 0, x: 472, y: 96, r: 34, when: "both", name: "A jar lost its label" },
  { id: "bak-mug", scene: 0, x: 252, y: 282, r: 34, when: "both", name: "Mug handle flipped sides" },
  { id: "bak-bread", scene: 0, x: 332, y: 338, r: 42, when: "both", name: "Loaf scoring lines differ" },
  { id: "bak-berry", scene: 0, x: 452, y: 270, r: 36, when: "early", name: "One strawberry is missing" },
  { id: "bak-cherry", scene: 0, x: 526, y: 276, r: 34, when: "early", name: "Pastry lost its cherry" },
  { id: "bak-cookie", scene: 0, x: 96, y: 298, r: 36, when: "late", name: "Cookie changed shape" },
  { id: "bak-spoon", scene: 0, x: 166, y: 314, r: 34, when: "late", name: "An extra spoon appeared" },
  // Scene 2 — Midnight Express
  { id: "exp-bench", scene: 1, x: 88, y: 318, r: 40, when: "both", name: "Bench slat is missing" },
  { id: "exp-arrow", scene: 1, x: 118, y: 255, r: 38, when: "both", name: "Platform arrow reversed" },
  { id: "exp-case", scene: 1, x: 152, y: 388, r: 38, when: "both", name: "Suitcase buckle vanished" },
  { id: "exp-flower", scene: 1, x: 176, y: 128, r: 38, when: "both", name: "Flower petal count differs" },
  { id: "exp-number", scene: 1, x: 402, y: 177, r: 40, when: "early", name: "Carriage number changed" },
  { id: "exp-window", scene: 1, x: 366, y: 237, r: 40, when: "early", name: "Window divider is gone" },
  { id: "exp-wheel", scene: 1, x: 330, y: 352, r: 40, when: "late", name: "Trolley wheel spokes differ" },
  { id: "exp-brick", scene: 1, x: 458, y: 214, r: 42, when: "late", name: "One station brick is missing" },
  // Scene 3 — The Velvet Theatre
  { id: "the-violin", scene: 2, x: 70, y: 290, r: 44, when: "both", name: "Violin peg count differs" },
  { id: "the-balcony", scene: 2, x: 538, y: 178, r: 40, when: "both", name: "Balcony ornament missing" },
  { id: "the-mask", scene: 2, x: 518, y: 302, r: 40, when: "both", name: "Comedy mask turned over" },
  { id: "the-crystal", scene: 2, x: 295, y: 76, r: 42, when: "both", name: "Chandelier crystal count differs" },
  { id: "the-tassel", scene: 2, x: 202, y: 410, r: 36, when: "early", name: "Curtain tassel is missing" },
  { id: "the-diamond", scene: 2, x: 295, y: 232, r: 42, when: "early", name: "Curtain diamond pattern changed" },
  { id: "the-star", scene: 2, x: 252, y: 180, r: 40, when: "late", name: "An extra stage star appeared" },
  { id: "the-pipes", scene: 2, x: 372, y: 268, r: 44, when: "late", name: "Organ pipe count differs" },
  // Scene 4 — The Last Observatory
  { id: "obs-stars", scene: 3, x: 122, y: 92, r: 44, when: "both", name: "Constellation line is missing" },
  { id: "obs-gear", scene: 3, x: 518, y: 92, r: 42, when: "both", name: "Gear tooth count differs" },
  { id: "obs-compass", scene: 3, x: 295, y: 388, r: 40, when: "both", name: "Compass needle reversed" },
  { id: "obs-book", scene: 3, x: 66, y: 182, r: 38, when: "both", name: "Book spine symbol changed" },
  { id: "obs-ruler", scene: 3, x: 148, y: 332, r: 38, when: "early", name: "Ruler graduations differ" },
  { id: "obs-dial", scene: 3, x: 218, y: 298, r: 38, when: "early", name: "Instrument dial reading changed" },
  { id: "obs-moon", scene: 3, x: 452, y: 330, r: 40, when: "late", name: "Moon phase illustration differs" },
  { id: "obs-screw", scene: 3, x: 526, y: 300, r: 38, when: "late", name: "Brass box screw head missing" },
];

export function differencesForScene(sceneIndex) {
  return DIFFERENCES.filter((d) => d.scene === sceneIndex);
}

export function isVisibleInMoment(diff, moment) {
  if (diff.when === "both") return true;
  return moment === 0 ? diff.when === "early" : diff.when === "late";
}
