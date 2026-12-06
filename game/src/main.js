// The Last Light of Marrow Bay — wiring: the loop, the HUD, and the flow.
// One clear job: connect the rules, the painter, and the page.

import { CONFIG, HOTSPOTS, LINES } from "./config.js";
import { makeWorld } from "./world.js";
import { makePip, updatePip, walkPipTo } from "./character.js";
import { makeGame, startNight, clickAt, useHotspot, useNearestHotspot, updateGame } from "./game.js";
import { render } from "./render.js";
import { makeInput } from "./input.js";
import { iconFor } from "./icons.js";
import { applyShot } from "./shots.js";

const params = new URLSearchParams(location.search);
const shot = params.get("shot");

const canvas = document.getElementById("scene");
const ctx = canvas.getContext("2d");
const world = makeWorld();
const pip = makePip();

const $ = (id) => document.getElementById(id);
const hud = {
  stepsNum: $("steps-num"),
  tip: $("hud-tip"),
  invSlots: $("inv-slots"),
  dlgSpeaker: $("dlg-speaker"),
  dlgText: $("dlg-text"),
  titleScreen: $("screen-title"),
  endScreen: $("screen-end"),
  endHead: $("end-head"),
  endSub: $("end-sub"),
  endStats: $("end-stats"),
  endRank: $("end-rank"),
};

function onHud(game) {
  hud.stepsNum.textContent = String(game.world.clicks);
}

function onDialogue(game) {
  hud.dlgSpeaker.textContent = game.speaker;
  hud.dlgText.textContent = game.dialogue;
}

function onInventory(game) {
  const items = game.world.inventory;
  const slots = [];
  for (let i = 0; i < 4; i++) {
    const item = items[i];
    if (item) {
      const names = { matches: "Matches", flask: "Oil Flask", flaskFull: "Flask (full)", key: "Brass Key" };
      slots.push(`<div class="slot">${iconFor(item)}<span>${names[item] || item}</span></div>`);
    } else {
      slots.push('<div class="slot empty"></div>');
    }
  }
  hud.invSlots.innerHTML = slots.join("");
}

function onEnd(game, result) {
  hud.titleScreen.classList.add("hidden");
  hud.endScreen.classList.remove("hidden");
  hud.endHead.textContent = "THE LIGHT IS BACK";
  hud.endSub.textContent = "Dawn breaks over Marrow Bay.";
  hud.endStats.innerHTML =
    `<dt>CLICKS TAKEN</dt><dd>${result.clicks}</dd>` +
    `<dt>TIME</dt><dd>${result.time}</dd>` +
    `<dt>THE LAMP</dt><dd>LIT</dd>`;
  hud.endRank.textContent = `RANK — ${result.rank}`;
  onHud(game);
}

const callbacks = { onHud, onDialogue, onInventory, onEnd };
const game = makeGame(world, pip, callbacks);
game.hover = null;

function begin() {
  if (game.world.phase === "title") {
    startNight(game);
    hud.titleScreen.classList.add("hidden");
  }
}

function restart() {
  if (game.world.phase === "end") {
    const fresh = makeWorld();
    Object.assign(game.world, fresh);
    game.world.phase = "playing";
    game.pip.x = CONFIG.pipStartX;
    game.pip.dir = 1;
    game.pip.walking = false;
    game.pip.targetX = null;
    hud.endScreen.classList.add("hidden");
    startNight(game);
  }
}

const input = makeInput(canvas, {
  onClick(x, y) {
    begin();
    clickAt(game, x, y);
  },
  onHover(hover, label, x, y) {
    game.hover = hover;
    if (hover) {
      hud.tip.textContent = label;
      hud.tip.style.left = `${x}px`;
      hud.tip.style.top = `${y}px`;
      hud.tip.classList.add("show");
      canvas.style.cursor = "pointer";
    } else {
      hud.tip.classList.remove("show");
      canvas.style.cursor = "pointer";
    }
  },
  onBegin() {
    begin();
  },
  onRestart() {
    restart();
  },
  onUseNearest() {
    useNearestHotspot(game);
  },
  onHotspotKey(spot) {
    if (game.world.phase !== "playing") return;
    useHotspot(game, spot);
  },
  onNudge(dir) {
    if (game.world.phase !== "playing") return;
    walkPipTo(game.pip, Math.max(90, Math.min(1190, game.pip.x + dir * 160)), null);
  },
});

onInventory(game);
onDialogue(game);

// Screenshot scenes: the game is put into its shot state, then rendered.
if (shot) {
  hud.titleScreen.classList.add("hidden");
  applyShot(game, shot, callbacks);
  if (shot === "start") hud.titleScreen.classList.remove("hidden");
  if (shot === "end") hud.endScreen.classList.remove("hidden");
}

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  // Screenshot scenes stay frozen exactly as applyShot set them.
  if (!shot) {
    updateGame(game, dt);
    updatePip(game.pip, dt);
  }
  render(ctx, game, now / 1000);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
void HOTSPOTS;
void LINES;
