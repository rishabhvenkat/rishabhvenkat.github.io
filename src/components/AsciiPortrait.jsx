import React, { useEffect, useRef, useState } from "react";
import { profile } from "../data";

const CHARS = " .:-=+*#%@".split("");

const sizeFor = (w) => (w <= 480 ? Math.min(240, w - 40) : w <= 768 ? Math.min(300, w - 60) : 420);

// Turn the cut-out photo (transparent background) into a grid of ASCII "particles".
function buildParticles(img, size) {
  const { x: cx, y: cy, w: cw, h: ch } = profile.asciiCrop;
  const sx = img.width * cx;
  const sy = img.height * cy;
  const sw = img.width * cw;
  const sh = img.height * ch;

  const off = document.createElement("canvas");
  off.width = size;
  off.height = size;
  const ctx = off.getContext("2d", { willReadFrequently: true });
  const scale = Math.min(size / sw, size / sh);
  const dw = sw * scale;
  const dh = sh * scale;
  const ox = (size - dw) / 2;
  const oy = (size - dh) / 2;
  ctx.drawImage(img, sx, sy, sw, sh, ox, oy, dw, dh);
  const px = ctx.getImageData(0, 0, size, size).data;

  const fontSize = size <= 300 ? 5 : 7;
  const colGap = fontSize * 0.7;
  const rowGap = fontSize * 1.1;

  // First pass: sample luminance, then auto-stretch contrast.
  const samples = [];
  let min = 1;
  let max = 0;
  for (let y = oy; y < oy + dh; y += rowGap) {
    for (let x = ox; x < ox + dw; x += colGap) {
      const i = (Math.floor(y) * size + Math.floor(x)) * 4;
      if (px[i + 3] < 128) continue;
      const lum = (0.299 * px[i] + 0.587 * px[i + 1] + 0.114 * px[i + 2]) / 255;
      min = Math.min(min, lum);
      max = Math.max(max, lum);
      // fade out the bottom edge where the photo is cropped
      const ny = (y - oy) / dh;
      samples.push({ x, y, lum, edge: Math.min(1, (1 - ny) / 0.2) });
    }
  }
  const range = Math.max(0.01, max - min);

  return samples
    .map((s) => {
      const b = Math.pow((s.lum - min) / range, 0.85);
      const char = CHARS[Math.round(b * (CHARS.length - 1))];
      return { x: s.x, y: s.y, char, alpha: (0.3 + b * 0.7) * s.edge };
    })
    .filter((p) => p.char !== " " && p.alpha > 0.05)
    .map((p) => ({
      ...p,
      targetX: p.x,
      targetY: p.y,
      x: p.x + (Math.random() - 0.5) * 400,
      y: p.y + (Math.random() - 0.5) * 400,
      vx: 0,
      vy: 0,
      delay: Math.random() * 0.4,
      shimmer: Math.random() * Math.PI * 2,
      fontSize,
    }));
}

export default function AsciiPortrait() {
  const canvasRef = useRef(null);
  const [size, setSize] = useState(() => sizeFor(window.innerWidth));
  const [img, setImg] = useState(null);

  useEffect(() => {
    const onResize = () => setSize(sizeFor(window.innerWidth));
    window.addEventListener("resize", onResize);
    const image = new Image();
    image.onload = () => setImg(image);
    image.src = profile.asciiPhoto;
    return () => window.removeEventListener("resize", onResize);
  }, []);

  useEffect(() => {
    if (!img) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.scale(dpr, dpr);

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const particles = buildParticles(img, size);
    const mouse = { x: -1000, y: -1000, tx: -1000, ty: -1000, active: false };
    const start = performance.now();
    let raf;

    if (reduced) particles.forEach((p) => ((p.x = p.targetX), (p.y = p.targetY), (p.delay = 0)));

    const draw = () => {
      raf = requestAnimationFrame(draw);
      ctx.clearRect(0, 0, size, size);
      const t = (performance.now() - start) / 1000;
      mouse.x += (mouse.tx - mouse.x) * 0.15;
      mouse.y += (mouse.ty - mouse.y) * 0.15;
      ctx.font = `${particles[0]?.fontSize || 7}px monospace`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      for (const p of particles) {
        const pt = reduced ? 10 : t - p.delay;
        if (pt < 0) continue;
        const fade = 1 - Math.pow(1 - Math.min(pt / 1.5, 1), 2);
        const live = mouse.active || pt < 3;
        const shimmer = live && !reduced ? Math.sin(t * 2 + p.shimmer) * 0.1 : 0;
        const alpha = Math.max(0, p.alpha * fade + shimmer);

        if (!reduced) {
          if (mouse.active) {
            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const dist = Math.hypot(dx, dy);
            const maxDist = size * 0.2;
            if (dist > 0 && dist < maxDist) {
              const f = (1 - dist / maxDist) * 4;
              p.vx += (dx / dist) * f;
              p.vy += (dy / dist) * f;
            }
          }
          const move = 1 - Math.pow(1 - Math.min(pt / 2.5, 1), 3);
          const pull = 0.01 + move * 0.08;
          p.vx += (p.targetX - p.x) * pull;
          p.vy += (p.targetY - p.y) * pull;
          if (live) {
            p.vx += Math.sin(t * 0.5 + p.targetY * 0.1) * 0.15;
            p.vy += Math.cos(t * 0.5 + p.targetX * 0.1) * 0.15;
            p.vx *= 0.92;
            p.vy *= 0.92;
          } else {
            p.vx *= 0.85;
            p.vy *= 0.85;
          }
          p.x += p.vx;
          p.y += p.vy;
        }

        ctx.fillStyle = `rgba(100, 255, 218, ${alpha})`;
        ctx.fillText(p.char, p.x, p.y);
      }
    };
    draw();

    const move = (e) => {
      const r = canvas.getBoundingClientRect();
      const pt = e.touches ? e.touches[0] : e;
      mouse.tx = pt.clientX - r.left;
      mouse.ty = pt.clientY - r.top;
      mouse.active = true;
    };
    const leave = () => {
      mouse.active = false;
      mouse.tx = mouse.ty = -1000;
    };
    canvas.addEventListener("mousemove", move);
    canvas.addEventListener("mouseleave", leave);
    canvas.addEventListener("touchmove", move, { passive: true });
    canvas.addEventListener("touchend", leave);
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("mousemove", move);
      canvas.removeEventListener("mouseleave", leave);
      canvas.removeEventListener("touchmove", move);
      canvas.removeEventListener("touchend", leave);
    };
  }, [img, size]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size, cursor: "crosshair" }}
      aria-label={`ASCII portrait of ${profile.fullName}`}
      role="img"
    />
  );
}
