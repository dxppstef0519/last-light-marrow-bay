// The Last Light of Marrow Bay — everything tunable lives here:
// the room, the three hotspots, the pocket items, and every line spoken.

export const CONFIG = {
  viewWidth: 1280,
  viewHeight: 800,
  floorY: 640,
  pipSpeed: 260,
  pipStartX: 170,
};

// The three hotspots. Each one: where it is on the canvas, what it is
// called, and the point Pip walks to before using it.
export const HOTSPOTS = [
  {
    id: "logbook",
    name: "Logbook",
    key: "1",
    x: 500, y: 500, w: 150, h: 90,
    standX: 575, standY: 640,
    hint: "Read the logbook",
  },
  {
    id: "lamp",
    name: "Brass Lamp",
    key: "2",
    x: 655, y: 250, w: 110, h: 120,
    standX: 710, standY: 640,
    hint: "Use the brass lamp",
  },
  {
    id: "chest",
    name: "Sea-Chest",
    key: "3",
    x: 800, y: 585, w: 150, h: 95,
    standX: 875, standY: 640,
    hint: "Open the sea-chest",
  },
];

export const MARA = { x: 1010, y: 640, name: "MARA" };

// Pocket items. Each has a small SVG icon drawn in icons.js order:
// the inventory strip renders them from these ids.
export const ITEMS = {
  matches: { id: "matches", name: "Matches" },
  flask: { id: "flask", name: "Oil Flask" },
  flaskFull: { id: "flaskFull", name: "Flask (full)" },
  key: { id: "key", name: "Brass Key" },
};

// What Mara says. She remembers: every line is picked from the flags.
export const LINES = {
  intro: "The storm took our light, Pip. The bay is dark tonight — and a dark bay eats ships.",
  logbookFirst:
    "Listen well. The key to the chest is tucked in the lamp's base — and the oil is inside the chest. That is the whole of it.",
  logbookAgain:
    "The logbook says what it says, Pip. Key in the lamp, oil in the chest.",
  lampBeforeLogbook:
    "A brass lamp, dark as the bay. Best read the logbook first, Pip — it remembers what I forget.",
  lampFindKey:
    "There! Behind the lamp's base — a brass key. I told you the logbook remembers.",
  lampFill:
    "Pour it slow. The lamp drinks the oil — now it only wants a flame.",
  lampLit: "Strike it, Pip. Strike it and let the bay see us again.",
  lampDone: "Look at her burn. Marrow Bay has its light back.",
  chestLocked: "Locked fast. It wants a brass key, and I have not got one.",
  chestOpen: "Inside — an oil jar, still half full! Fill your flask, quick.",
  chestEmpty: "Empty now, but for the smell of the sea.",
  maraHintLogbook: "Start with the logbook on the desk, Pip. It remembers what I forget.",
  maraHintKey: "The key is in the lamp's base — the logbook said so. Go on.",
  maraHintChest: "You have the key. The chest is waiting, and the oil is in it.",
  maraHintOil: "Fill your flask from the oil jar, then pour it into the lamp.",
  maraHintFlame: "The lamp is full. Strike a match, Pip — strike a match!",
  maraDone: "You did it, Pip. You brought the light back to Marrow Bay.",
  walkTo: "Right you are.",
};

export function rankFor(clicks) {
  if (clicks <= 12) return "SHARP-EYED KEEPER";
  if (clicks <= 20) return "STEADY HAND";
  return "LEISURELY LIGHTKEEPER";
}
