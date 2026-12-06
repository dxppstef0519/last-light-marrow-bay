// The Last Light of Marrow Bay — the rules: what each hotspot does,
// what Mara remembers, and how the night ends. One clear job: the story.

import { HOTSPOTS, LINES, MARA, rankFor } from "./config.js";
import { giveItem, swapItem } from "./world.js";
import { walkPipTo, stopPip } from "./character.js";

export function makeGame(world, pip, callbacks) {
  return { world, pip, callbacks, dialogue: LINES.intro, speaker: MARA.name };
}

export function startNight(game) {
  game.world.phase = "playing";
  game.world.startedAt = game.world.now;
  game.world.clicks = 0;
  game.dialogue = LINES.intro;
  game.speaker = MARA.name;
  game.callbacks.onDialogue(game);
  game.callbacks.onInventory(game);
}

function say(game, speaker, line) {
  game.dialogue = line;
  game.speaker = speaker;
  game.callbacks.onDialogue(game);
}

export function countClick(game) {
  game.world.clicks += 1;
  game.callbacks.onHud(game);
}

export function clickAt(game, sx, sy) {
  if (game.world.phase !== "playing") return;
  // Mara first: clicking her asks for a hint.
  if (Math.abs(sx - MARA.x) < 55 && sy > 440 && sy < 660) {
    countClick(game);
    say(game, MARA.name, maraHint(game.world));
    return;
  }
  const spot = HOTSPOTS.find(
    (h) => sx >= h.x && sx <= h.x + h.w && sy >= h.y && sy <= h.y + h.h,
  );
  if (spot) {
    countClick(game);
    useHotspot(game, spot);
    return;
  }
  // Anywhere else on the floor: Pip walks there.
  if (sy > 600) {
    countClick(game);
    walkPipTo(game.pip, Math.max(90, Math.min(1190, sx)), null);
  }
}

export function useHotspot(game, spot) {
  const world = game.world;
  walkPipTo(game.pip, spot.standX, () => interact(game, spot));
}

export function useNearestHotspot(game) {
  if (game.world.phase !== "playing") return;
  let best = null;
  let bestDist = Infinity;
  for (const spot of HOTSPOTS) {
    const dist = Math.abs(spot.standX - game.pip.x);
    if (dist < bestDist) {
      bestDist = dist;
      best = spot;
    }
  }
  if (best && bestDist < 320) {
    countClick(game);
    useHotspot(game, best);
  }
}

export function maraHint(world) {
  if (world.lampLit) return LINES.maraDone;
  if (world.lampFilled) return LINES.maraHintFlame;
  if (world.hasOil) return LINES.maraHintOil;
  if (world.hasKey) return LINES.maraHintChest;
  if (world.readLogbook) return LINES.maraHintKey;
  return LINES.maraHintLogbook;
}

function interact(game, spot) {
  const world = game.world;
  if (spot.id === "logbook") {
    if (!world.readLogbook) {
      world.readLogbook = true;
      say(game, MARA.name, LINES.logbookFirst);
    } else {
      say(game, MARA.name, LINES.logbookAgain);
    }
    return;
  }
  if (spot.id === "lamp") {
    if (world.lampLit) {
      say(game, MARA.name, LINES.lampDone);
      return;
    }
    if (world.lampFilled) {
      world.lampLit = true;
      say(game, "PIP", LINES.lampLit);
      game.callbacks.onInventory(game);
      endNight(game);
      return;
    }
    if (world.hasOil) {
      world.lampFilled = true;
      swapItem(world, "flaskFull", "flask");
      say(game, "PIP", LINES.lampFill);
      game.callbacks.onInventory(game);
      return;
    }
    if (world.hasKey) {
      say(game, MARA.name, LINES.maraHintChest);
      return;
    }
    if (world.readLogbook) {
      world.hasKey = true;
      giveItem(world, "key");
      say(game, "PIP", LINES.lampFindKey);
      game.callbacks.onInventory(game);
      return;
    }
    say(game, MARA.name, LINES.lampBeforeLogbook);
    return;
  }
  if (spot.id === "chest") {
    if (world.chestOpen) {
      say(game, MARA.name, LINES.chestEmpty);
      return;
    }
    if (world.hasKey) {
      world.chestOpen = true;
      world.hasOil = true;
      swapItem(world, "flask", "flaskFull");
      say(game, "PIP", LINES.chestOpen);
      game.callbacks.onInventory(game);
      return;
    }
    say(game, MARA.name, LINES.chestLocked);
  }
}

export function updateGame(game, dt) {
  const world = game.world;
  world.now += dt;
  if (world.phase === "playing") {
    world.elapsed = world.now - world.startedAt;
  }
  world.beamAngle += dt * 0.25;
  world.fireFlicker = 0.75 + 0.25 * Math.sin(world.now * 9) * Math.sin(world.now * 5.3);
}

function endNight(game) {
  const world = game.world;
  world.phase = "end";
  world.elapsed = world.now - world.startedAt;
  const minutes = Math.floor(world.elapsed / 60);
  const seconds = Math.floor(world.elapsed % 60).toString().padStart(2, "0");
  game.callbacks.onEnd(game, {
    clicks: world.clicks,
    time: `${minutes}:${seconds}`,
    rank: rankFor(world.clicks),
  });
}

export function formatSteps(world) {
  return String(world.clicks);
}
