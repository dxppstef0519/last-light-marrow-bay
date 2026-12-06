// The Last Light of Marrow Bay — everything the eye sees.
// One clear job: paint the keeper's cottage, its people, and its light.

import { CONFIG, HOTSPOTS, MARA } from "./config.js";

export function render(ctx, game, time) {
  const world = game.world;
  paintWall(ctx, time, world);
  paintWindow(ctx, world, time);
  paintFireplace(ctx, world, time);
  paintDesk(ctx, world);
  paintChest(ctx, world);
  paintLamp(ctx, world, time);
  paintProps(ctx);
  paintMara(ctx, world, time);
  paintPip(ctx, game.pip, time);
  paintMarkers(ctx, game, time);
  if (world.lampLit) paintDawn(ctx, time);
}

function paintWall(ctx, time, world) {
  // Warm plaster above, plank floor below.
  const wall = ctx.createLinearGradient(0, 0, 0, CONFIG.floorY);
  wall.addColorStop(0, world.lampLit ? "#6b5a48" : "#4a3d2f");
  wall.addColorStop(1, world.lampLit ? "#54432e" : "#33291d");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, CONFIG.viewWidth, CONFIG.floorY);
  const floor = ctx.createLinearGradient(0, CONFIG.floorY, 0, CONFIG.viewHeight);
  floor.addColorStop(0, "#5a4128");
  floor.addColorStop(1, "#332415");
  ctx.fillStyle = floor;
  ctx.fillRect(0, CONFIG.floorY, CONFIG.viewWidth, CONFIG.viewHeight - CONFIG.floorY);
  ctx.strokeStyle = "rgba(0,0,0,0.35)";
  ctx.lineWidth = 2;
  for (let y = CONFIG.floorY + 26; y < CONFIG.viewHeight; y += 26) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(CONFIG.viewWidth, y);
    ctx.stroke();
  }
  // Ceiling beams.
  ctx.fillStyle = "#2e2013";
  ctx.fillRect(0, 58, CONFIG.viewWidth, 18);
  ctx.fillRect(0, 180, CONFIG.viewWidth, 14);
  // Rug.
  ctx.fillStyle = "#7a2f2f";
  ctx.beginPath();
  ctx.ellipse(640, 712, 230, 34, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#c9a24a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(640, 712, 200, 26, 0, 0, Math.PI * 2);
  ctx.stroke();
  void time;
}

function paintWindow(ctx, world, time) {
  const cx = 300;
  const cy = 250;
  const r = 108;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();
  // Night sky, or dawn once the lamp is lit.
  const sky = ctx.createLinearGradient(cx, cy - r, cx, cy + r);
  if (world.lampLit) {
    sky.addColorStop(0, "#e8a85c");
    sky.addColorStop(0.6, "#c96f3f");
    sky.addColorStop(1, "#5e3a5e");
  } else {
    sky.addColorStop(0, "#0a1030");
    sky.addColorStop(0.6, "#16224e");
    sky.addColorStop(1, "#2c3a5e");
  }
  ctx.fillStyle = sky;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  // Stars.
  if (!world.lampLit) {
    ctx.fillStyle = "#dfe8ff";
    const stars = [[250, 180, 1.6], [330, 165, 1.2], [285, 205, 1.8], [360, 210, 1.1], [225, 230, 1.4], [350, 250, 1.3]];
    for (const [x, y, s] of stars) {
      ctx.globalAlpha = 0.5 + 0.4 * Math.sin(time * 1.5 + x);
      ctx.beginPath();
      ctx.arc(x, y, s, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    // Moon.
    ctx.fillStyle = "#f2ead0";
    ctx.beginPath();
    ctx.arc(245, 185, 16, 0, Math.PI * 2);
    ctx.fill();
  }
  // Sea.
  ctx.fillStyle = world.lampLit ? "#7a5a8a" : "#0e1a33";
  ctx.fillRect(cx - r, cy + 38, r * 2, r);
  ctx.strokeStyle = world.lampLit ? "#e8a85c" : "#2c4a6e";
  ctx.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    const yy = cy + 58 + i * 18;
    for (let x = cx - r; x <= cx + r; x += 12) {
      const y = yy + Math.sin(x * 0.08 + time * 1.6 + i * 2) * 3;
      if (x === cx - r) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  // The lighthouse on its rock, and its beam.
  ctx.fillStyle = "#1a1420";
  ctx.beginPath();
  ctx.moveTo(330, cy + 38);
  ctx.lineTo(338, cy - 18);
  ctx.lineTo(352, cy - 18);
  ctx.lineTo(360, cy + 38);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#1a1420";
  ctx.fillRect(336, cy - 30, 18, 12);
  const beamLen = 300;
  const beamAngle = world.lampLit ? -0.35 : world.beamAngle;
  const bx = 345;
  const by = cy - 24;
  const beam = ctx.createLinearGradient(bx, by, bx + Math.cos(beamAngle) * beamLen, by + Math.sin(beamAngle) * beamLen);
  const strength = world.lampLit ? 0.85 : 0.35;
  beam.addColorStop(0, `rgba(255,230,160,${strength})`);
  beam.addColorStop(1, "rgba(255,230,160,0)");
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(bx, by);
  ctx.lineTo(bx + Math.cos(beamAngle - 0.09) * beamLen, by + Math.sin(beamAngle - 0.09) * beamLen);
  ctx.lineTo(bx + Math.cos(beamAngle + 0.09) * beamLen, by + Math.sin(beamAngle + 0.09) * beamLen);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = world.lampLit ? "#ffe9a8" : "#8a7a5a";
  ctx.beginPath();
  ctx.arc(bx, by, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  // Window frame.
  ctx.strokeStyle = "#2e2013";
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 4, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(cx - r, cy);
  ctx.lineTo(cx + r, cy);
  ctx.moveTo(cx, cy - r);
  ctx.lineTo(cx, cy + r);
  ctx.stroke();
}

function paintFireplace(ctx, world, time) {
  const x0 = 1080;
  const y0 = 400;
  // Stone surround.
  ctx.fillStyle = "#5a5a58";
  ctx.fillRect(x0, y0, 150, 240);
  ctx.strokeStyle = "rgba(0,0,0,0.4)";
  ctx.lineWidth = 2;
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 3; col++) {
      ctx.strokeRect(x0 + col * 50 + (row % 2) * 12 - 6, y0 + row * 48, 50, 48);
    }
  }
  // Firebox and fire.
  ctx.fillStyle = "#160d08";
  ctx.fillRect(x0 + 30, y0 + 120, 90, 120);
  const flick = world.fireFlicker;
  const fire = ctx.createRadialGradient(x0 + 75, y0 + 205, 4, x0 + 75, y0 + 205, 55 * flick + 12);
  fire.addColorStop(0, "rgba(255,220,120,0.95)");
  fire.addColorStop(0.5, "rgba(255,140,50,0.75)");
  fire.addColorStop(1, "rgba(255,80,20,0)");
  ctx.fillStyle = fire;
  ctx.beginPath();
  ctx.arc(x0 + 75, y0 + 205, 55 * flick + 12, 0, Math.PI * 2);
  ctx.fill();
  // Flame tongues over the logs.
  const flameH = 34 * flick + 8;
  ctx.fillStyle = "#ff7a2a";
  ctx.beginPath();
  ctx.moveTo(x0 + 52, y0 + 222);
  ctx.quadraticCurveTo(x0 + 62, y0 + 222 - flameH, x0 + 72, y0 + 222);
  ctx.quadraticCurveTo(x0 + 82, y0 + 222 - flameH * 0.7, x0 + 92, y0 + 222);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#ffd76a";
  ctx.beginPath();
  ctx.moveTo(x0 + 62, y0 + 222);
  ctx.quadraticCurveTo(x0 + 70, y0 + 222 - flameH * 0.6, x0 + 78, y0 + 222);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#3a2412";
  ctx.fillRect(x0 + 45, y0 + 222, 60, 10);
  ctx.fillRect(x0 + 52, y0 + 212, 46, 10);
  // Mantel with candles.
  ctx.fillStyle = "#2e2013";
  ctx.fillRect(x0 - 8, y0 - 14, 166, 16);
  ctx.fillStyle = "#e8dcc0";
  ctx.fillRect(x0 + 18, y0 - 38, 8, 24);
  ctx.fillRect(x0 + 120, y0 - 38, 8, 24);
  ctx.fillStyle = "#ffc857";
  ctx.beginPath();
  ctx.arc(x0 + 22, y0 - 42, 3.5 + Math.sin(time * 7) * 0.8, 0, Math.PI * 2);
  ctx.arc(x0 + 124, y0 - 42, 3.5 + Math.cos(time * 6) * 0.8, 0, Math.PI * 2);
  ctx.fill();
  void time;
}

function paintDesk(ctx, world) {
  // A wooden desk, and the open logbook on it.
  ctx.fillStyle = "#4a3018";
  ctx.fillRect(430, 540, 220, 16);
  ctx.fillRect(445, 556, 14, 84);
  ctx.fillRect(620, 556, 14, 84);
  ctx.fillStyle = "#6b4423";
  ctx.fillRect(430, 540, 220, 6);
  // Open logbook: two cream pages.
  ctx.fillStyle = "#e8dcc0";
  ctx.beginPath();
  ctx.moveTo(500, 500);
  ctx.quadraticCurveTo(550, 488, 600, 500);
  ctx.lineTo(600, 536);
  ctx.quadraticCurveTo(550, 524, 500, 536);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#8a7a5a";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(550, 492);
  ctx.lineTo(550, 532);
  ctx.stroke();
  ctx.strokeStyle = "rgba(60,40,20,0.7)";
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(512, 502 + i * 9);
    ctx.lineTo(540, 500 + i * 9);
    ctx.moveTo(560, 500 + i * 9);
    ctx.lineTo(588, 502 + i * 9);
    ctx.stroke();
  }
  // Ink pot and quill.
  ctx.fillStyle = "#1a1a22";
  ctx.beginPath();
  ctx.arc(625, 528, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#e8dcc0";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(625, 520);
  ctx.quadraticCurveTo(640, 500, 648, 492);
  ctx.stroke();
  void world;
}

function paintChest(ctx, world) {
  const x0 = 800;
  const y0 = 585;
  // A sea-chest with brass bands; the lid swings open once unlocked.
  ctx.fillStyle = "#4a2f16";
  ctx.fillRect(x0, y0 + 40, 150, 55);
  ctx.fillStyle = "#5d3d1e";
  ctx.beginPath();
  ctx.ellipse(x0 + 75, y0 + 40, 75, 26, 0, Math.PI, 0);
  ctx.fill();
  ctx.strokeStyle = "#c9a24a";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(x0 + 30, y0 + 14);
  ctx.lineTo(x0 + 30, y0 + 95);
  ctx.moveTo(x0 + 120, y0 + 14);
  ctx.lineTo(x0 + 120, y0 + 95);
  ctx.stroke();
  if (world.chestOpen) {
    // Lid swung back, warm glow from the oil jar inside.
    ctx.fillStyle = "#5d3d1e";
    ctx.save();
    ctx.translate(x0 + 8, y0 + 40);
    ctx.rotate(-1.1);
    ctx.fillRect(-75, -26, 150, 26);
    ctx.restore();
    const glow = ctx.createRadialGradient(x0 + 75, y0 + 30, 2, x0 + 75, y0 + 30, 60);
    glow.addColorStop(0, "rgba(255,200,90,0.5)");
    glow.addColorStop(1, "rgba(255,200,90,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x0 + 75, y0 + 30, 60, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Brass lock.
    ctx.fillStyle = "#c9a24a";
    ctx.fillRect(x0 + 66, y0 + 30, 18, 22);
    ctx.fillStyle = "#2e2013";
    ctx.beginPath();
    ctx.arc(x0 + 75, y0 + 40, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintLamp(ctx, world, time) {
  const x = 710;
  const y = 300;
  // Bracket and brass body.
  ctx.strokeStyle = "#3a2a16";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(x - 40, y - 34);
  ctx.lineTo(x, y - 34);
  ctx.stroke();
  ctx.fillStyle = "#8a6d2f";
  ctx.beginPath();
  ctx.moveTo(x - 26, y - 30);
  ctx.lineTo(x + 26, y - 30);
  ctx.lineTo(x + 18, y + 34);
  ctx.lineTo(x - 18, y + 34);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#c9a24a";
  ctx.beginPath();
  ctx.arc(x, y - 30, 10, 0, Math.PI * 2);
  ctx.fill();
  if (world.lampLit) {
    const glow = ctx.createRadialGradient(x, y, 4, x, y, 150);
    glow.addColorStop(0, "rgba(255,220,130,0.85)");
    glow.addColorStop(0.5, "rgba(255,180,80,0.28)");
    glow.addColorStop(1, "rgba(255,180,80,0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, 150, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#fff2c0";
    ctx.beginPath();
    ctx.arc(x, y, 12 + Math.sin(time * 8) * 1.5, 0, Math.PI * 2);
    ctx.fill();
  } else {
    ctx.fillStyle = "#2e2a22";
    ctx.beginPath();
    ctx.arc(x, y, 9, 0, Math.PI * 2);
    ctx.fill();
  }
  void time;
}

function paintProps(ctx) {
  // Coat hook with Mara's oilskin coat.
  ctx.fillStyle = "#2e2013";
  ctx.fillRect(168, 280, 10, 60);
  ctx.fillStyle = "#3d4a2f";
  ctx.beginPath();
  ctx.moveTo(173, 300);
  ctx.lineTo(150, 420);
  ctx.lineTo(196, 420);
  ctx.closePath();
  ctx.fill();
  // Framed chart of the bay.
  ctx.fillStyle = "#6b5636";
  ctx.fillRect(880, 200, 110, 80);
  ctx.fillStyle = "#e8dcc0";
  ctx.fillRect(888, 208, 94, 64);
  ctx.strokeStyle = "#3d5a7a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(895, 265);
  ctx.quadraticCurveTo(920, 230, 950, 250);
  ctx.quadraticCurveTo(965, 260, 975, 240);
  ctx.stroke();
  ctx.fillStyle = "#7a2f2f";
  ctx.beginPath();
  ctx.arc(935, 232, 4, 0, Math.PI * 2);
  ctx.fill();
  // Hanging herbs by the fireplace.
  ctx.strokeStyle = "#4a5a3a";
  ctx.lineWidth = 3;
  for (const [x, len] of [[1010, 42], [1030, 56], [1050, 36]]) {
    ctx.beginPath();
    ctx.moveTo(x, 180);
    ctx.lineTo(x, 180 + len);
    ctx.stroke();
  }
}

function paintMara(ctx, world, time) {
  const bob = Math.sin(time * 1.1) * 2;
  const x = MARA.x;
  const y = MARA.y + bob;
  // Long dress.
  ctx.fillStyle = "#3d4458";
  ctx.beginPath();
  ctx.moveTo(x - 26, y);
  ctx.lineTo(x - 18, y - 78);
  ctx.lineTo(x + 18, y - 78);
  ctx.lineTo(x + 26, y);
  ctx.closePath();
  ctx.fill();
  // Shawl.
  ctx.fillStyle = "#7a2f2f";
  ctx.beginPath();
  ctx.moveTo(x - 20, y - 76);
  ctx.lineTo(x, y - 52);
  ctx.lineTo(x + 20, y - 76);
  ctx.lineTo(x + 14, y - 84);
  ctx.lineTo(x - 14, y - 84);
  ctx.closePath();
  ctx.fill();
  // Head and grey bun.
  ctx.fillStyle = "#e8c39a";
  ctx.beginPath();
  ctx.arc(x, y - 96, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#c9c9c9";
  ctx.beginPath();
  ctx.arc(x, y - 106, 12, Math.PI, 0);
  ctx.arc(x, y - 110, 6, 0, Math.PI * 2);
  ctx.fill();
  // Apron.
  ctx.fillStyle = "#e8dcc0";
  ctx.fillRect(x - 12, y - 74, 24, 40);
  void world;
}

function paintPip(ctx, pip, time) {
  const bob = pip.walking ? Math.abs(Math.sin(pip.bobPhase)) * 4 : Math.sin(time * 1.4) * 1.5;
  const x = pip.x;
  const y = pip.y - bob;
  const lean = pip.walking ? pip.dir * 3 : 0;
  // Teal cloak.
  ctx.fillStyle = "#2f6f6a";
  ctx.beginPath();
  ctx.moveTo(x - 18 + lean, y);
  ctx.lineTo(x - 12 + lean, y - 52);
  ctx.lineTo(x + 12 + lean, y - 52);
  ctx.lineTo(x + 18 + lean, y);
  ctx.closePath();
  ctx.fill();
  // Hood and face.
  ctx.fillStyle = "#2f6f6a";
  ctx.beginPath();
  ctx.arc(x + lean, y - 60, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f2d7b0";
  ctx.beginPath();
  ctx.arc(x + lean + pip.dir * 3, y - 59, 7, 0, Math.PI * 2);
  ctx.fill();
  // Satchel.
  ctx.fillStyle = "#8a6d2f";
  ctx.fillRect(x - lean - 20, y - 34, 12, 14);
}

function paintMarkers(ctx, game, time) {
  const world = game.world;
  if (world.phase !== "playing") return;
  for (const spot of HOTSPOTS) {
    const done =
      (spot.id === "logbook" && world.readLogbook) ||
      (spot.id === "lamp" && world.lampLit) ||
      (spot.id === "chest" && world.chestOpen);
    const cx = spot.x + spot.w / 2;
    const cy = spot.y - 16;
    const pulse = 1 + 0.18 * Math.sin(time * 2.4);
    if (done) {
      ctx.strokeStyle = "#ffc857";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(cx, cy, 10 * pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#ffc857";
      ctx.font = "700 13px 'Segoe UI', Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("✓", cx, cy + 4.5);
    } else {
      ctx.fillStyle = "#ffc857";
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(pulse, pulse);
      ctx.beginPath();
      ctx.moveTo(0, -11);
      ctx.lineTo(8, 0);
      ctx.lineTo(0, 11);
      ctx.lineTo(-8, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
      if (game.hover === spot.id) {
        ctx.strokeStyle = "rgba(255,200,87,0.85)";
        ctx.lineWidth = 2;
        ctx.strokeRect(spot.x - 4, spot.y - 4, spot.w + 8, spot.h + 8);
      }
    }
  }
}

function paintDawn(ctx, time) {
  // Warm morning wash over the whole room.
  const wash = ctx.createLinearGradient(0, 0, 0, CONFIG.viewHeight);
  wash.addColorStop(0, "rgba(255,190,110,0.10)");
  wash.addColorStop(1, "rgba(255,170,90,0.16)");
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, CONFIG.viewWidth, CONFIG.viewHeight);
  void time;
}
