"use client";

import { useEffect, useRef } from "react";

const SKY_HEX_361 =
  "e4d9d4e4d9d4e5d9d4e5d9d4e5dad4e5dad4e5dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dbd5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad5e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e6dad4e5d9d4e5d9d4e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e5d9d3e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d8d2e4d7d2e4d7d1e4d7d1e4d7d1e4d7d1e3d7d1e3d7d1e3d7d1e3d6d1e3d6d0e3d6d0e3d6d0e2d5d0e2d5cfe2d4cfe2d4cfe2d4cee1d3cee1d3cee1d2cee1d2cee1d2cde0d1cde0d1cde0d1cde0d1cde0d1cde0d1cde1d1cde1d1cde1d1cde1d1cde1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee1d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d1cee2d0cde2d0cde1d0cde1d0cde1cfcce0cfcce0cfcbdfcecbdfcecadfcdcadecdc9deccc8deccc8deccc7decbc7dfcbc7dfcbc6e0cbc6e1cbc5e2cbc5e3cbc5e4ccc4e5ccc4e6ccc4e7cdc4e8cdc4e9cdc4eacec4eacec4eacec4ebcec4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebcfc4ebd0c4ecd0c4ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ecd0c5ebd0c4ebcfc4ebcfc4ebcfc4eacec3eacec3eacec3e9cdc2e9cdc2e9cdc1e8ccc1e8ccc1e7cbc0e7cabfe6c9bee3c6bbdcc0b7d2b7b1c5adacb9a3a6ad9aa1a3919d9889998c819580799174718e69698b6064895d62895f658a666b8d7072907b7a938481968d8897968e99a1949aac9b9cb7a29ec2a8a0caaea2cfb1a3d2b3a4d3b4a4d4b5a4d4b4a4d3b4a4d3b4a4d2b3a3d1b3a3cfb2a2ceb0a1ccaf9fcbae9ecaad9dcaac9dc9ac9dc9ac9dc9ad9dcaad9ecaae9fcbafa0cbb0a1ccb1a2ccb2a3cdb2a4cdb3a4cdb3a5cdb4a6cdb4a6cdb4a6cdb4a6cdb4a7ccb4a7ccb3a6cbb3a6cbb3a6cab2a6cab2a6c9b2a6c9b1a5c8b1a5c7b0a5c6b0a5c5afa4c4afa4c3aea4c2aea4c2ada4c1ada5c1aea6c1aea6c1afa7c1afa9c2b0aac3b2abc4b3adc5b5afc7b7b1c9b9b3cbbbb5cdbdb7cfbfb9d1c1bad3c3bcd5c5bed7c6c0d8c8c1dacac3dbcbc4ddcdc5decec7dfcfc8e0d0c9e1d1cae2d2cbe3d2cbe3d3cce4d4cce4d4cde5d4cde5d5cee5d5cee6d5cee6d6cee6d6cfe6d6cfe6d6cfe6d6cfe7d6cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7d0e7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cfe7d7cf";

const TIME_CURVE: [number, number][] = [
  [0, 0],
  [0.5, 0.9],
  [1.4, 4.75],
  [2.1, 5.2],
  [2.9, 6.95],
  [3.6, 7.9],
  [4.2, 10.7],
  [4.6, 11.25],
  [5.25, 14.2],
  [6, 15],
];

const ZOOM_CURVE: [number, number][] = [
  [0, 0.62],
  [8.6, 0.62],
  [10.2, 0.3],
  [11.4, 0.3],
  [13.6, 0.7],
  [15, 0.7],
];

const PAN_CURVE: [number, number][] = [
  [0, 0.6],
  [2, 0.58],
  [4.2, 0.4],
  [5.6, 0.36],
  [7, 0.66],
  [8.6, 0.68],
  [10.2, 0.56],
  [11.4, 0.56],
  [13.6, 0.5],
  [15, 0.5],
];

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function seg(s: number, a: number, b: number): number {
  if (b === a) return s >= b ? 1 : 0;
  return clamp((s - a) / (b - a), 0, 1);
}

function easeOutCubic(k: number): number {
  const r = 1 - k;
  return 1 - r * r * r;
}

function makeMonotoneHermite(pts: [number, number][]) {
  const n = pts.length;
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const d: number[] = [];
  for (let i = 0; i < n - 1; i++) {
    d.push((ys[i + 1] - ys[i]) / (xs[i + 1] - xs[i]));
  }
  const m: number[] = new Array(n).fill(0);
  m[0] = d[0];
  m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) {
    if (d[i - 1] * d[i] <= 0) {
      m[i] = 0;
    } else {
      m[i] = (2 * d[i - 1] * d[i]) / (d[i - 1] + d[i]);
    }
  }

  return (x: number): number => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let i = 0;
    while (i < n - 2 && x > xs[i + 1]) i++;
    const h = xs[i + 1] - xs[i];
    const t = (x - xs[i]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    const h00 = 2 * t3 - 3 * t2 + 1;
    const h10 = t3 - 2 * t2 + t;
    const h01 = -2 * t3 + 3 * t2;
    const h11 = t3 - t2;
    return h00 * ys[i] + h10 * h * m[i] + h01 * ys[i + 1] + h11 * h * m[i + 1];
  };
}

const evalFilmTime = makeMonotoneHermite(TIME_CURVE);
const evalZoom = makeMonotoneHermite(ZOOM_CURVE);
const evalPan = makeMonotoneHermite(PAN_CURVE);

function getSkyColor(frameIdx: number): string {
  const idx = clamp(Math.round(frameIdx), 0, 360);
  return `#${SKY_HEX_361.slice(idx * 6, idx * 6 + 6)}`;
}

/**
 * Draws a single 16:9 frame (1600x900 virtual coordinates) of the MiPeluca.top scroll film
 * recreating Ravel's 5-act tactile knitwear journey adapted to hair strands, HD lace & styles:
 * Act 1 (0–3.5s): Cream braided silk hills & red hair spool trailing one crimson thread
 * Act 2 (3.5–6.2s): Deep cobalt silky Remy wave ribbons ("Natural.")
 * Act 3 (6.2–9.2s): Honey-butter golden heat-friendly fiber dunes ("Fibra HD.")
 * Act 4 (9.2–12.2s): Tactile Swiss HD lace close-up with hand-tied pre-bleached knots ("Espera.")
 * Act 5 (12.2–15.0s): Three editorial hair portraits (glueless wave, luminous bob, men's invisible system) ("Una melena.")
 */
function renderWigSceneToVirtual(ctx: CanvasRenderingContext2D, t: number) {
  const W = 1600;
  const H = 900;
  const frameIdx = clamp(Math.round(t * 24), 0, 360);
  const sky = getSkyColor(frameIdx);

  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const act1 = 1 - seg(t, 2.8, 4.4);
  const act2 = seg(t, 2.6, 4.3) * (1 - seg(t, 5.6, 7.0));
  const act3 = seg(t, 5.4, 6.9) * (1 - seg(t, 8.6, 10.2));
  const act4 = seg(t, 8.6, 10.4) * (1 - seg(t, 11.4, 13.0));
  const act5 = seg(t, 11.6, 13.6);

  // ACT 1: Cream braided hair hills + rolling red thread spool
  if (act1 > 0.01) {
    ctx.save();
    ctx.globalAlpha = act1;

    // Soft backlit hair sheen horizon
    const grad = ctx.createLinearGradient(0, H * 0.35, 0, H);
    grad.addColorStop(0, "#ede1d9");
    grad.addColorStop(0.55, "#dfd0c5");
    grad.addColorStop(1, "#cbb8aa");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, H * 0.62);
    ctx.bezierCurveTo(W * 0.25, H * 0.44, W * 0.52, H * 0.72, W, H * 0.5);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    // Flowing hair wave striations across the cream hills
    for (let i = 0; i < 16; i++) {
      const yBase = H * 0.52 + i * 26;
      ctx.strokeStyle = i % 2 === 0 ? "rgba(122,74,0,0.12)" : "rgba(255,255,255,0.34)";
      ctx.lineWidth = i % 3 === 0 ? 5 : 2.5;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 64) {
        const wave = Math.sin(x * 0.0045 + i * 0.55 + t * 0.7) * 24;
        if (x === 0) ctx.moveTo(x, yBase + wave);
        else ctx.lineTo(x, yBase + wave);
      }
      ctx.stroke();
    }

    // Foreground sweeping silk wave crest
    ctx.fillStyle = "#e8dbd1";
    ctx.beginPath();
    ctx.moveTo(0, H * 0.78);
    ctx.bezierCurveTo(W * 0.32, H * 0.64, W * 0.68, H * 0.9, W, H * 0.7);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    // Rolling red hair thread trailing behind
    const p1 = seg(t, 0, 3.8);
    const bx = W * (0.56 + p1 * 0.36);
    const by = H * (0.64 - Math.sin(p1 * Math.PI) * 0.14);

    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(W * 0.08, H * 0.76);
    ctx.bezierCurveTo(W * 0.28, H * 0.82, W * 0.42, H * 0.58, bx, by);
    ctx.stroke();

    // Red yarn/hair spool orb
    const r = 74 - p1 * 18;
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(p1 * Math.PI * 3.5);
    const orbGrad = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
    orbGrad.addColorStop(0, "#e52b34");
    orbGrad.addColorStop(0.65, "#c8101a");
    orbGrad.addColorStop(1, "#7d070d");
    ctx.fillStyle = orbGrad;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "rgba(125,7,13,0.72)";
    ctx.lineWidth = 3;
    for (let k = -2; k <= 2; k++) {
      ctx.beginPath();
      ctx.arc(k * 9, 0, r * 0.88, -1.1, 1.1);
      ctx.stroke();
    }
    ctx.restore();
    ctx.restore();
  }

  // ACT 2: Deep Cobalt Silky Remy Hair Waves ("Natural.")
  if (act2 > 0.01) {
    ctx.save();
    ctx.globalAlpha = act2;
    const p2 = seg(t, 2.8, 6.2);

    const seaGrad = ctx.createLinearGradient(0, H * 0.28, 0, H);
    seaGrad.addColorStop(0, "#1943c9");
    seaGrad.addColorStop(0.45, "#0a2a9c");
    seaGrad.addColorStop(1, "#061657");
    ctx.fillStyle = seaGrad;
    ctx.beginPath();
    ctx.moveTo(0, H * 0.58);
    ctx.bezierCurveTo(W * 0.28, H * 0.32, W * 0.58, H * 0.78, W, H * 0.44);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    // Silky Remy hair-cuticle highlight ribbons
    for (let i = 0; i < 18; i++) {
      const yOff = H * 0.44 + i * 24;
      ctx.strokeStyle = i % 3 === 0 ? "rgba(236,224,216,0.28)" : "rgba(128,168,255,0.22)";
      ctx.lineWidth = i % 4 === 0 ? 6 : 2.5;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 48) {
        const y = yOff + Math.sin(x * 0.0052 - p2 * 3.2 + i * 0.42) * 32;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    // Arcing crimson silk thread & floating red orb on wave crest
    const bx = W * (0.28 + p2 * 0.34);
    const by = H * (0.48 - Math.sin(p2 * Math.PI) * 0.16);
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, H * 0.68);
    ctx.bezierCurveTo(W * 0.18, H * 0.42, bx - 120, by + 90, bx, by);
    ctx.stroke();

    ctx.fillStyle = "#c8101a";
    ctx.beginPath();
    ctx.arc(bx, by, 44, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#7d070d";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(bx, by, 32, 0.2, 2.6);
    ctx.stroke();

    ctx.restore();
  }

  // ACT 3: Golden Honey-Butter Heat-Friendly Fiber Dunes ("Fibra HD.")
  if (act3 > 0.01) {
    ctx.save();
    ctx.globalAlpha = act3;
    const p3 = seg(t, 5.6, 9.0);

    const duneGrad = ctx.createLinearGradient(0, H * 0.3, 0, H);
    duneGrad.addColorStop(0, "#f2c66d");
    duneGrad.addColorStop(0.55, "#d89c36");
    duneGrad.addColorStop(1, "#7a4a00");
    ctx.fillStyle = duneGrad;
    ctx.beginPath();
    ctx.moveTo(0, H * 0.5);
    ctx.bezierCurveTo(W * 0.34, H * 0.75, W * 0.66, H * 0.34, W, H * 0.56);
    ctx.lineTo(W, H);
    ctx.lineTo(0, H);
    ctx.closePath();
    ctx.fill();

    // Sweeping honey-blonde layered strands
    for (let i = 0; i < 16; i++) {
      const yOff = H * 0.48 + i * 25;
      ctx.strokeStyle = i % 2 === 0 ? "rgba(255,244,214,0.34)" : "rgba(122,74,0,0.22)";
      ctx.lineWidth = i % 3 === 0 ? 5.5 : 2.5;
      ctx.beginPath();
      for (let x = 0; x <= W; x += 50) {
        const y = yOff + Math.cos(x * 0.0042 + p3 * 2.4 + i * 0.35) * 28;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
    }

    const bx = W * (0.72 - p3 * 0.26);
    const by = H * (0.56 + Math.sin(p3 * Math.PI) * 0.14);
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(W, H * 0.46);
    ctx.bezierCurveTo(W * 0.85, H * 0.72, bx + 120, by - 50, bx, by);
    ctx.stroke();

    ctx.fillStyle = "#c8101a";
    ctx.beginPath();
    ctx.arc(bx, by, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ACT 4: Tactile Swiss HD Lace Micro-Mesh & Hand-Tied Knots ("Espera.")
  if (act4 > 0.01) {
    ctx.save();
    ctx.globalAlpha = act4;
    const p4 = seg(t, 8.8, 12.0);

    // Warm translucent Swiss Lace backdrop
    ctx.fillStyle = "#2b1d17";
    ctx.fillRect(0, 0, W, H);

    // Hexagonal HD Lace fine grid
    const cell = 38 + (1 - p4) * 22;
    ctx.strokeStyle = "rgba(236, 224, 216, 0.22)";
    ctx.lineWidth = 1.6;
    for (let row = -1; row < H / cell + 2; row++) {
      for (let col = -1; col < W / cell + 2; col++) {
        const cx = col * cell + (row % 2 === 0 ? 0 : cell * 0.5);
        const cy = row * cell * 0.88;
        ctx.beginPath();
        for (let s = 0; s < 6; s++) {
          const ang = (Math.PI / 3) * s + Math.PI / 6;
          const px = cx + Math.cos(ang) * (cell * 0.48);
          const py = cy + Math.sin(ang) * (cell * 0.48);
          if (s === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();
      }
    }

    // Layered color bands pulling back into the woven hairline cap
    const bandY = H * (0.28 + p4 * 0.12);
    const bandH = H * 0.13;
    ctx.fillStyle = "rgba(236, 224, 216, 0.88)";
    ctx.fillRect(W * 0.08, bandY, W * 0.84, bandH);
    ctx.fillStyle = "rgba(10, 42, 156, 0.88)";
    ctx.fillRect(W * 0.08, bandY + bandH, W * 0.84, bandH);
    ctx.fillStyle = "rgba(216, 156, 54, 0.9)";
    ctx.fillRect(W * 0.08, bandY + bandH * 2, W * 0.84, bandH);

    // Red thread weaving horizontally through the lace hairline
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(W * 0.06, bandY + bandH * 1.5);
    ctx.bezierCurveTo(
      W * 0.35,
      bandY + bandH * 0.3,
      W * 0.65,
      bandY + bandH * 2.7,
      W * 0.94,
      bandY + bandH * 1.3
    );
    ctx.stroke();
    ctx.restore();
  }

  // ACT 5: Three Editorial Hair Silhouettes Reveal ("Una" ... "melena.")
  if (act5 > 0.01) {
    ctx.save();
    ctx.globalAlpha = act5;
    const scale = 0.88 + act5 * 0.12;
    ctx.translate(W * 0.5, H * 0.56);
    ctx.scale(scale, scale);
    ctx.translate(-W * 0.5, -H * 0.56);

    // Warm paper studio backdrop
    ctx.fillStyle = "#e7d7cf";
    ctx.fillRect(0, 0, W, H);

    // Subtle editorial studio floor shadow
    const shadowGrad = ctx.createRadialGradient(W * 0.5, H * 0.88, 60, W * 0.5, H * 0.88, 620);
    shadowGrad.addColorStop(0, "rgba(16,13,12,0.16)");
    shadowGrad.addColorStop(1, "rgba(16,13,12,0)");
    ctx.fillStyle = shadowGrad;
    ctx.fillRect(0, H * 0.68, W, H * 0.32);

    const drawPortrait = (
      cx: number,
      cy: number,
      hairColor: string,
      accentColor: string,
      style: "bob" | "waves" | "men"
    ) => {
      // Shoulders / garment
      ctx.fillStyle = accentColor;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 225, 138, 128, 0, Math.PI, Math.PI * 2);
      ctx.fill();

      // Neck & oval face silhouette
      ctx.fillStyle = "#d9b49c";
      ctx.fillRect(cx - 24, cy + 68, 48, 56);
      ctx.beginPath();
      ctx.ellipse(cx, cy + 6, 74, 92, 0, 0, Math.PI * 2);
      ctx.fill();

      // Hairpiece silhouette
      ctx.fillStyle = hairColor;
      if (style === "waves") {
        ctx.beginPath();
        ctx.moveTo(cx - 88, cy - 30);
        ctx.bezierCurveTo(cx - 98, cy - 132, cx + 98, cy - 132, cx + 88, cy - 30);
        ctx.bezierCurveTo(cx + 126, cy + 60, cx + 114, cy + 190, cx + 72, cy + 235);
        ctx.lineTo(cx + 52, cy + 165);
        ctx.bezierCurveTo(cx + 76, cy + 80, cx + 76, cy - 42, cx, cy - 58);
        ctx.bezierCurveTo(cx - 76, cy - 42, cx - 76, cy + 80, cx - 52, cy + 165);
        ctx.lineTo(cx - 72, cy + 235);
        ctx.bezierCurveTo(cx - 114, cy + 190, cx - 126, cy + 60, cx - 88, cy - 30);
        ctx.closePath();
        ctx.fill();
      } else if (style === "bob") {
        ctx.beginPath();
        ctx.moveTo(cx - 86, cy - 26);
        ctx.bezierCurveTo(cx - 94, cy - 128, cx + 94, cy - 128, cx + 86, cy - 26);
        ctx.bezierCurveTo(cx + 102, cy + 45, cx + 94, cy + 104, cx + 62, cy + 112);
        ctx.lineTo(cx + 56, cy + 18);
        ctx.bezierCurveTo(cx + 68, cy - 44, cx - 68, cy - 44, cx - 56, cy + 18);
        ctx.lineTo(cx - 62, cy + 112);
        ctx.bezierCurveTo(cx - 94, cy + 104, cx - 102, cy + 45, cx - 86, cy - 26);
        ctx.closePath();
        ctx.fill();
      } else {
        // Men's modern textured hair system
        ctx.beginPath();
        ctx.moveTo(cx - 74, cy - 12);
        ctx.bezierCurveTo(cx - 86, cy - 114, cx + 84, cy - 122, cx + 78, cy - 16);
        ctx.bezierCurveTo(cx + 60, cy - 48, cx - 44, cy - 58, cx - 74, cy - 12);
        ctx.closePath();
        ctx.fill();
      }

      // Soft smile & editorial expression lines
      ctx.strokeStyle = "rgba(16,13,12,0.55)";
      ctx.lineWidth = 3;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(cx, cy + 28, 22, 0.25, Math.PI - 0.25);
      ctx.stroke();
    };

    // Left: Cobalt sweater + Luminous Bob
    drawPortrait(W * 0.3, H * 0.58, "#b87e34", "#0a2a9c", "bob");
    // Right: Ochre sweater + Men's Invisible Skin Hair System
    drawPortrait(W * 0.7, H * 0.58, "#2a1e18", "#9c6311", "men");
    // Center: Cream/pattern editorial top + Glueless Natural Remy Waves + crimson signature thread
    drawPortrait(W * 0.5, H * 0.54, "#1e1410", "#100d0c", "waves");

    // Signature crimson thread draping across center portrait collar
    ctx.strokeStyle = "#c8101a";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(W * 0.42, H * 0.78);
    ctx.bezierCurveTo(W * 0.47, H * 0.72, W * 0.53, H * 0.84, W * 0.59, H * 0.76);
    ctx.stroke();
    ctx.fillStyle = "#c8101a";
    ctx.beginPath();
    ctx.arc(W * 0.5, H * 0.78, 14, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

export default function RavelWigScrollFilm() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const ballRef = useRef<HTMLDivElement | null>(null);

  const s0Ref = useRef<HTMLDivElement | null>(null);
  const s1Ref = useRef<HTMLDivElement | null>(null);
  const s2Ref = useRef<HTMLDivElement | null>(null);
  const s3Ref = useRef<HTMLDivElement | null>(null);
  const s4Ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const virtualCanvas = document.createElement("canvas");
    virtualCanvas.width = 1600;
    virtualCanvas.height = 900;
    const vctx = virtualCanvas.getContext("2d");
    if (!vctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let stageHeight = window.innerHeight || 900;
    let cw = window.innerWidth;
    let ch = window.innerHeight;
    let dpr = 1;
    let isMobile = false;
    let currentS = 0;
    let lastDrawnS = -999;
    let lastTime = performance.now();
    let rafId = 0;

    const overlays: {
      el: HTMLDivElement | null;
      timings: [number, number, number, number];
      isButtonFade?: boolean;
    }[] = [
      { el: s0Ref.current, timings: [-1, -0.5, 0.3, 0.55] },
      { el: s1Ref.current, timings: [1.4, 1.65, 2.05, 2.25] },
      { el: s2Ref.current, timings: [2.85, 3.1, 3.55, 3.75] },
      { el: s3Ref.current, timings: [4.2, 4.32, 4.55, 4.68] },
      { el: s4Ref.current, timings: [5.15, 5.5, 9, 10], isButtonFade: true },
    ];

    function layout() {
      if (!canvas) return;
      cw = window.innerWidth;
      ch = window.innerHeight;
      stageHeight = Math.max(1, ch);
      isMobile = cw <= 760 || (ch > cw && cw <= 900);
      dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 2 : 1.5);
      canvas.width = Math.round(cw * dpr);
      canvas.height = Math.round(ch * dpr);
      lastDrawnS = -999;
    }

    function updateOverlays(s: number) {
      for (const ov of overlays) {
        const el = ov.el;
        if (!el) continue;
        const [inFrom, inTo, outFrom, outTo] = ov.timings;
        const visible = s >= inFrom - 0.05 && s <= outTo + 0.05;
        el.style.visibility = visible ? "visible" : "hidden";
        if (!visible) continue;

        const lines = el.querySelectorAll<HTMLElement>(".ln > span");
        lines.forEach((span, n) => {
          const gap = (inTo - inFrom) * 0.18 * n;
          const a = easeOutCubic(seg(s, inFrom + gap, inTo + gap));
          const b = seg(s, outFrom, outTo);
          const yPct = ((1 - a) - b * b) * 112;
          span.style.transform = `translate3d(0, ${yPct.toFixed(2)}%, 0)`;
        });

        const fadeBtns = el.querySelectorAll<HTMLElement>("[data-fade]");
        fadeBtns.forEach((btn) => {
          const a = easeOutCubic(seg(s, inFrom, inTo));
          const b = seg(s, outFrom, outTo);
          btn.style.opacity = `${(a * (1 - b)).toFixed(3)}`;
        });
      }
    }

    function drawFrame(s: number) {
      if (!ctx || !vctx) return;
      let filmTime: number;
      if (reducedMotion) {
        if (s < 0.9) filmTime = 0;
        else if (s < 2.5) filmTime = 5.04;
        else if (s < 4.0) filmTime = 7.62;
        else if (s < 5.0) filmTime = 11.0;
        else filmTime = 15.0;
      } else {
        filmTime = evalFilmTime(clamp(s, 0, 6));
      }

      renderWigSceneToVirtual(vctx, filmTime);

      const canvasW = cw * dpr;
      const canvasH = ch * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);

      if (isMobile) {
        const zoom = evalZoom(filmTime);
        const pan = evalPan(filmTime);
        const frameIdx = clamp(Math.round(filmTime * 24), 0, 360);
        const sky = getSkyColor(frameIdx);

        ctx.fillStyle = sky;
        ctx.fillRect(0, 0, canvasW, canvasH);

        const drawW = canvasW / zoom;
        const drawH = drawW * (900 / 1600);
        const drawX = clamp(canvasW / 2 - pan * drawW, canvasW - drawW, 0);
        const drawY = canvasH - drawH;

        ctx.drawImage(virtualCanvas, drawX, drawY, drawW, drawH);

        const fadeH = drawH * 0.13;
        const grad = ctx.createLinearGradient(0, drawY, 0, drawY + fadeH);
        grad.addColorStop(0, sky);
        grad.addColorStop(1, "rgba(228,217,212,0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, drawY - 2, canvasW, fadeH + 4);
      } else {
        const aspect = 1600 / 900;
        const viewAspect = canvasW / canvasH;
        let dw = canvasW;
        let dh = canvasH;
        let dx = 0;
        let dy = 0;
        if (viewAspect > aspect) {
          dw = canvasW;
          dh = canvasW / aspect;
          dy = (canvasH - dh) / 2;
        } else {
          dh = canvasH;
          dw = canvasH * aspect;
          dx = (canvasW - dw) / 2;
        }
        ctx.drawImage(virtualCanvas, dx, dy, dw, dh);
      }
    }

    function tick(now: number) {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const goal = window.scrollY / stageHeight;
      if (reducedMotion) {
        currentS = goal;
      } else {
        const diff = goal - currentS;
        if (Math.abs(diff) < 0.0003) currentS = goal;
        else currentS += diff * (1 - Math.exp(-dt / 0.1));
      }

      if (Math.abs(currentS - lastDrawnS) > 0.0002) {
        lastDrawnS = currentS;
        window.dispatchEvent(new CustomEvent("mipeluca-film-scroll", { detail: { s: currentS } }));

        if (railRef.current && ballRef.current) {
          const p = clamp(currentS / 6, 0, 1);
          const railH = Math.max(1, railRef.current.clientHeight - 22);
          ballRef.current.style.transform = `translate3d(0, ${(p * railH).toFixed(1)}px, 0) rotate(${(p * 900).toFixed(1)}deg)`;
          railRef.current.style.opacity = currentS > 6.3 ? "0" : "1";
        }

        if (currentS <= 7.1) {
          drawFrame(currentS);
          updateOverlays(currentS);
        }
      }

      rafId = requestAnimationFrame(tick);
    }

    layout();
    drawFrame(0);
    updateOverlays(0);
    rafId = requestAnimationFrame(tick);

    window.addEventListener("resize", layout, { passive: true });
    window.addEventListener("load", layout, { passive: true });
    if (document.fonts?.ready) {
      document.fonts.ready.then(layout).catch(() => {});
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", layout);
      window.removeEventListener("load", layout);
    };
  }, []);

  return (
    <>
      {/* Fixed Right-Edge Progress Rail with Rotating Crimson Hair Spool */}
      <div ref={railRef} className="ravel-rail" aria-hidden="true">
        <div className="ravel-rail-line" />
        <div ref={ballRef} className="ravel-rail-ball">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <circle cx="12" cy="12" r="10.5" fill="#c8101a" />
            <path d="M5 7C9 5 15 6 19 10" fill="none" stroke="#7d070d" strokeWidth="1.2" />
            <path d="M4 11C9 9 15 10 20 14" fill="none" stroke="#7d070d" strokeWidth="1.2" />
            <path d="M5 16C10 14 15 15 19 18" fill="none" stroke="#7d070d" strokeWidth="1.2" />
            <path d="M8 3C6 9 7 15 11 21" fill="none" stroke="#7d070d" strokeWidth="1.1" />
            <path d="M15 3C13 9 14 15 17 20" fill="none" stroke="#7d070d" strokeWidth="1.1" />
          </svg>
        </div>
      </div>

      <div id="top" ref={wrapRef} className="ravel-film-wrap">
        <div className="ravel-stage">
          <canvas
            id="film"
            ref={canvasRef}
            role="img"
            aria-label="Una hebra roja recorre ondas de cabello natural y encaje suizo hasta revelar tres estilos capilares indetectables"
          />

          {/* s0: Already visible at top */}
          <div ref={s0Ref} className="ravel-say">
            <div
              className="ravel-say-s0 absolute"
              style={{ left: "var(--pad)", top: "14%", maxWidth: "min(92vw, 960px)" }}
            >
              <h1
                className="ravel-h"
                style={{ fontSize: "clamp(48px, 7.2vw, 132px)" }}
              >
                <span className="ln">
                  <span>Todo empieza con</span>
                </span>
                <span className="ln">
                  <span>una hebra.</span>
                </span>
              </h1>
              <p className="sub mt-[0.9em] text-[#100d0c]">
                <span className="ln">
                  <span>Pelucas, prótesis y extensiones indetectables.</span>
                </span>
              </p>
            </div>
          </div>

          {/* s1: Cobalt Natural Remy Beat */}
          <div ref={s1Ref} className="ravel-say">
            <div
              className="ravel-say-s1 absolute"
              style={{ left: "45%", top: "34%", maxWidth: "min(90vw, 680px)" }}
            >
              <h2 className="big" style={{ color: "var(--cobalt)" }}>
                <span className="ln">
                  <span>Natural.</span>
                </span>
              </h2>
              <p className="sub text-[#100d0c]">
                <span className="ln">
                  <span>Cabello Remy 100% y encaje HD que se funde con tu piel.</span>
                </span>
              </p>
              <span className="ln">
                <span>
                  <a href="#natural" className="more">
                    Ver línea Natural
                  </a>
                </span>
              </span>
            </div>
          </div>

          {/* s2: Ochre Heat-Friendly HD Fiber Beat */}
          <div ref={s2Ref} className="ravel-say">
            <div
              className="ravel-say-s2 absolute"
              style={{ left: "var(--pad)", top: "13%", maxWidth: "min(90vw, 680px)" }}
            >
              <h2 className="big" style={{ color: "var(--ochre)" }}>
                <span className="ln">
                  <span>Fibra HD.</span>
                </span>
              </h2>
              <p className="sub text-[#100d0c]">
                <span className="ln">
                  <span>Memoria de peinado y resistencia térmica lista al instante.</span>
                </span>
              </p>
            </div>
          </div>

          {/* s3: Swiss Lace Micro-Detail Pause */}
          <div ref={s3Ref} className="ravel-say">
            <div
              className="ravel-say-s3 absolute font-black tracking-[-0.055em] text-white"
              style={{ left: "62%", top: "60%", fontSize: "clamp(34px, 4.6vw, 84px)" }}
            >
              <span className="ln">
                <span>Espera.</span>
              </span>
            </div>
          </div>

          {/* s4: Final Hold — "Una" ... "melena." + CTA */}
          <div ref={s4Ref} className="ravel-say">
            <h2
              className="ravel-say-s4-h2 ravel-h absolute flex items-center justify-between"
              style={{
                left: "var(--pad)",
                right: "calc(var(--pad) + 36px)",
                top: "11%",
                fontSize: "clamp(54px, 11vw, 200px)",
              }}
            >
              <span className="ln">
                <span>Una</span>
              </span>
              <span className="ln">
                <span>melena.</span>
              </span>
            </h2>

            <p
              className="ravel-say-s4-sub sub absolute text-[#100d0c]"
              style={{ left: "var(--pad)", bottom: "36px", maxWidth: "14em" }}
            >
              <span className="ln">
                <span>Tu medida, tu rostro y tu estilo en una sola guía.</span>
              </span>
            </p>

            <a
              href="#recomendador"
              data-fade=""
              className="ravel-say-s4-btn btn absolute"
              style={{ right: "calc(var(--pad) + 36px)", bottom: "32px" }}
            >
              Probar recomendador
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
