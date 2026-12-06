// The Last Light of Marrow Bay — mouse and keyboard.
// One clear job: turn clicks, keys and hovers into the intents the rules read.

import { HOTSPOTS, MARA } from "./config.js";

export function makeInput(canvas, handlers) {
  const input = { hover: null };

  function toLocal(event) {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  }

  canvas.addEventListener("click", (event) => {
    const { x, y } = toLocal(event);
    handlers.onClick(x, y);
  });

  canvas.addEventListener("mousemove", (event) => {
    const { x, y } = toLocal(event);
    let hover = null;
    let label = "";
    if (Math.abs(x - MARA.x) < 55 && y > 440 && y < 660) {
      hover = "mara";
      label = "Mara — ask her";
    } else {
      const spot = HOTSPOTS.find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h);
      if (spot) {
        hover = spot.id;
        label = spot.hint;
      }
    }
    if (hover !== input.hover) {
      input.hover = hover;
      handlers.onHover(hover, label, x, y);
    } else if (hover) {
      handlers.onHover(hover, label, x, y);
    }
  });

  window.addEventListener("keydown", (event) => {
    if (event.repeat) return;
    if (["ArrowLeft", "ArrowRight", "Space"].includes(event.code)) event.preventDefault();
    if (event.code === "Enter" || event.code === "Space") handlers.onBegin();
    if (event.code === "KeyR") handlers.onRestart();
    if (event.code === "KeyE") handlers.onUseNearest();
    const spot = HOTSPOTS.find((h) => h.key === event.key);
    if (spot) handlers.onHotspotKey(spot);
    if (event.code === "ArrowLeft") handlers.onNudge(-1);
    if (event.code === "ArrowRight") handlers.onNudge(1);
  });

  return input;
}
