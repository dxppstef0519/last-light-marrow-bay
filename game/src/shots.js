// The Last Light of Marrow Bay — deterministic screenshot scenes.
// One clear job: put the real game into the exact state each screenshot
// shows, using the same state the rules use. ?shot=start|play|end&seed=1

import { LINES } from "./config.js";
import { giveItem, swapItem } from "./world.js";

export function applyShot(game, shot, callbacks) {
  const world = game.world;

  if (shot === "start") {
    game.world.phase = "title";
    game.pip.x = 170;
    game.pip.dir = 1;
    game.dialogue = LINES.intro;
    game.speaker = "MARA";
    callbacks.onDialogue(game);
    callbacks.onInventory(game);
    return;
  }

  world.phase = "playing";
  world.startedAt = 0;
  world.now = 96; // a little into the night, so the beam has swept
  if (shot === "play") {
    // Mid-game: logbook read, key found, chest opened, flask full.
    world.readLogbook = true;
    world.hasKey = true;
    world.chestOpen = true;
    world.hasOil = true;
    world.clicks = 7;
    world.elapsed = 96;
    giveItem(world, "key");
    swapItem(world, "flask", "flaskFull");
    game.pip.x = 875;
    game.pip.dir = -1;
    game.dialogue = "Oil! Now fill the lamp, and strike a match.";
    game.speaker = "MARA";
    callbacks.onDialogue(game);
    callbacks.onInventory(game);
    callbacks.onHud(game);
    return;
  }

  if (shot === "end") {
    // The night won: lamp lit, dawn breaking, every step done.
    world.readLogbook = true;
    world.hasKey = true;
    world.chestOpen = true;
    world.hasOil = true;
    world.lampFilled = true;
    world.lampLit = true;
    world.clicks = 11;
    world.elapsed = 214;
    giveItem(world, "key");
    game.pip.x = 710;
    game.pip.dir = 1;
    game.dialogue = "Look at her burn. Marrow Bay has its light back.";
    game.speaker = "MARA";
    world.phase = "end";
    callbacks.onDialogue(game);
    callbacks.onInventory(game);
    callbacks.onEnd(game, {
      clicks: 11,
      time: "3:34",
      rank: "SHARP-EYED KEEPER",
    });
  }
}
