// The Last Light of Marrow Bay — the state of the room.
// One clear job: what has been read, found, opened, filled and lit.

import { CONFIG } from "./config.js";

export function makeWorld() {
  return {
    phase: "title", // title | playing | end
    readLogbook: false,
    hasKey: false,
    chestOpen: false,
    hasOil: false,
    lampFilled: false,
    lampLit: false,
    inventory: ["matches", "flask"],
    clicks: 0,
    startedAt: 0,
    elapsed: 0,
    now: 0,
    beamAngle: -0.5,
    fireFlicker: 0,
  };
}

export function resetWorld(world) {
  const fresh = makeWorld();
  fresh.phase = "playing";
  fresh.startedAt = world.now;
  return fresh;
}

export function pipHome() {
  return { x: CONFIG.pipStartX, y: CONFIG.floorY, vx: 0, dir: 1, walking: false, targetX: null, arrive: null };
}

export function inventoryHas(world, itemId) {
  return world.inventory.includes(itemId);
}

export function giveItem(world, itemId) {
  if (!world.inventory.includes(itemId)) world.inventory.push(itemId);
}

export function swapItem(world, fromId, toId) {
  const at = world.inventory.indexOf(fromId);
  if (at >= 0) world.inventory[at] = toId;
}
