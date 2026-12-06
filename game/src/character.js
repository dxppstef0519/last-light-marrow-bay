// The Last Light of Marrow Bay — Pip, the apprentice, and Mara, the keeper.
// One clear job: where the two characters stand, and how Pip walks.

import { CONFIG } from "./config.js";

export function makePip() {
  return {
    x: CONFIG.pipStartX,
    y: CONFIG.floorY,
    dir: 1,
    walking: false,
    targetX: null,
    arrive: null, // function to run when Pip reaches targetX
    bobPhase: 0,
  };
}

export function walkPipTo(pip, x, arrive) {
  pip.targetX = x;
  pip.arrive = arrive || null;
  pip.walking = true;
}

export function updatePip(pip, dt) {
  if (!pip.walking || pip.targetX === null) {
    pip.walking = false;
    return;
  }
  const dx = pip.targetX - pip.x;
  const step = CONFIG.pipSpeed * dt;
  if (Math.abs(dx) <= step) {
    pip.x = pip.targetX;
    pip.walking = false;
    pip.targetX = null;
    const arrive = pip.arrive;
    pip.arrive = null;
    if (arrive) arrive();
    return;
  }
  pip.dir = dx > 0 ? 1 : -1;
  pip.x += Math.sign(dx) * step;
  pip.bobPhase += dt * 10;
}

export function stopPip(pip) {
  pip.walking = false;
  pip.targetX = null;
  pip.arrive = null;
}
