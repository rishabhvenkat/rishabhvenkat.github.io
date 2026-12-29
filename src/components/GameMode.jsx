import React, { useCallback, useEffect, useRef, useState } from "react";
import "../styles/GameMode.css";

/* ------------------------------------------------------------------ *
 *  Game mode: a pixel robot hops down the page on floating ledges and
 *  the page's own text. Scroll to explore, collect every star, and
 *  don't fall out of view.
 * ------------------------------------------------------------------ */

const STAR_COUNT = 5;
const SCALE = 2;
const W = 14 * SCALE;
const H = 16 * SCALE;

// Slow, floaty physics.
const GRAVITY = 0.24;
const JUMP = -7.4; // ≈114px jump height
const MAX_FALL = 9;
const ACCEL = 0.32;
const MAX_RUN = 2.1;
const FRICTION = 0.82;
const COYOTE = 6;
const JUMP_BUFFER = 6;
const STEP = 1000 / 60;

const LEDGE_W = 72;
const LEDGE_H = 8;
const SPAWN_REVEAL = 16; // frames between each spawn ledge appearing

// Page elements the robot can also stand on (top edge = one-way platform).
const PLATFORM_SELECTORS = [
  ".intro-title", ".intro-desc", ".intro-contact",
  ".section-title", ".explore-link",
  ".about-description p", ".about-description li",
  ".joblist-job-title", ".job-description li",
  ".card-title", ".card-tech", ".full-log-link",
  ".art-description", "#credits div",
].join(",");

const PALETTE = { W: "#ccd6f6", S: "#8892b0", V: "#0a192f", G: "#64ffda", Y: "#ffd166" };
const HEAD = [
  "......YY......",
  "......SS......",
  "..WWWWWWWWWW..",
  ".WWWWWWWWWWWW.",
  ".WVVVVVVVVVVW.",
  ".WVVGGVVVGGVW.",
  ".WVVGGVVVGGVW.",
  ".WVVVVVVVVVVW.",
  ".WWWWWWWWWWWW.",
  "..SSSSSSSSSS..",
  "...WWWWWWWW...",
  "...WWWGWWWW...",
  "...WWWWWWWW...",
];
const LEGS = {
  stand: ["...SSS..SSS...", "...WWW..WWW...", "..WWWW..WWWW.."],
  walk: ["..SSS....SSS..", "..WWW....WWW..", ".WWWW....WWWW."],
  air: ["...SSSSSSSS...", "....WW..WW....", ".............."],
};

function drawRobot(ctx, x, y, p, frame) {
  const moving = Math.abs(p.vx) > 0.3;
  const legs = !p.onGround ? LEGS.air : moving && Math.floor(frame / 9) % 2 ? LEGS.walk : LEGS.stand;
  const blink = frame % 200 < 7;
  const bob = p.onGround && !moving && Math.floor(frame / 32) % 2 ? 1 : 0;
  const rows = [...HEAD, ...legs];
  ctx.save();
  ctx.translate(Math.round(x + (p.facing < 0 ? W : 0)), Math.round(y));
  ctx.scale(p.facing < 0 ? -SCALE : SCALE, SCALE);
  rows.forEach((row, ry) => {
    const off = ry < HEAD.length ? bob : 0;
    for (let rx = 0; rx < row.length; rx++) {
      let c = row[rx];
      if (c === ".") continue;
      if (c === "G" && blink) c = "V";
      ctx.fillStyle = PALETTE[c];
      ctx.fillRect(rx, ry + off, 1, 1);
    }
  });
  ctx.restore();
}

function drawLedge(ctx, x, y, w, alpha) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = "rgba(0, 0, 0, 0.2)";
  ctx.fillRect(x + 2, y + LEDGE_H, w - 2, 3);
  ctx.fillStyle = "#112240";
  ctx.fillRect(x, y, w, LEDGE_H);
  ctx.fillStyle = "rgba(100, 255, 218, 0.55)";
  ctx.fillRect(x, y, w, 2);
  ctx.fillStyle = "rgba(100, 255, 218, 0.1)";
  for (let px = x + 5; px < x + w - 3; px += 9) ctx.fillRect(px, y + 4, 2, 2);
  ctx.restore();
}

function drawStar(ctx, x, y, t, seed) {
  const cy = y + Math.sin(t * 2.6 + seed) * 2.5;
  const r = 8 + Math.sin(t * 4 + seed) * 0.8;
  ctx.save();
  const glow = ctx.createRadialGradient(x, cy, 0, x, cy, 20);
  glow.addColorStop(0, `rgba(255, 209, 102, ${0.28 + 0.1 * Math.sin(t * 3 + seed)})`);
  glow.addColorStop(1, "rgba(255, 209, 102, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(x - 20, cy - 20, 40, 40);
  ctx.translate(x, cy);
  ctx.rotate(Math.sin(t * 1.4 + seed) * 0.3);
  ctx.fillStyle = "#ffd166";
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    const rr = i % 2 ? r * 0.32 : r;
    ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#fff4d6";
  ctx.fillRect(-1.5, -1.5, 3, 3);
  ctx.restore();
}

function pagePlatforms() {
  const sy = window.scrollY;
  const out = [];
  document.querySelectorAll(PLATFORM_SELECTORS).forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 40 || r.height > 140) return;
    out.push({ x: r.left, y: r.top + sy, w: r.width });
  });
  return out;
}

/*  Level layout.
 *  - A staircase of "spawn" ledges at the top that cascades in one by one.
 *  - Two zig-zag lanes of ledges down each side gutter of the page, spaced so
 *    you can always climb back up (rise < jump height).
 *  - Stars sit on lane ledges, one per vertical band of the page.            */
function buildLevel(navBottom, vw, pageBottom) {
  const ledges = [];
  const mk = (x, y, spawn = -1) => ({ x: Math.round(x), y: Math.round(y), w: LEDGE_W, spawn, alpha: 0 });

  const contentLeft = Math.max(0, (vw - 1000) / 2);
  const gutter = Math.max(contentLeft, 110);
  const laneA = Math.max(10, gutter / 2 - LEDGE_W + 4);
  const laneB = laneA + LEDGE_W + 26;
  const rightA = vw - laneB - LEDGE_W;
  const rightB = vw - laneA - LEDGE_W;

  // spawn staircase near the top-left
  const spawn = [
    [30, navBottom + 200],
    [170, navBottom + 150],
    [320, navBottom + 230],
    [460, navBottom + 170],
  ].map(([x, y], i) => mk(x, y, i));
  ledges.push(...spawn);

  // side lanes
  const lanes = [];
  [[laneA, laneB], [rightA, rightB]].forEach(([a, b], side) => {
    let y = navBottom + 420 + side * 50;
    let i = 0;
    while (y < pageBottom - 140) {
      const l = mk(i % 2 ? b : a, y);
      l.side = side;
      lanes.push(l);
      y += 88 + Math.random() * 14;
      i++;
    }
  });
  ledges.push(...lanes);

  // one star per band, on a random lane ledge in that band
  const top = navBottom + 520;
  const band = (pageBottom - 200 - top) / STAR_COUNT;
  const stars = [];
  for (let i = 0; i < STAR_COUNT; i++) {
    const options = lanes.filter((l) => l.y >= top + band * i && l.y < top + band * (i + 1));
    const l = options[Math.floor(Math.random() * options.length)];
    if (l) stars.push({ x: l.x + l.w / 2, y: l.y - 20, got: false, seed: i * 1.7 });
  }
  return { ledges, stars };
}

export default function GameMode() {
  const [active, setActive] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [status, setStatus] = useState("playing");
  const [found, setFound] = useState(0);
  const [total, setTotal] = useState(STAR_COUNT);
  const [run, setRun] = useState(0);
  const canvasRef = useRef(null);

  const restart = useCallback(() => {
    setStatus("playing");
    setFound(0);
    setRun((r) => r + 1);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("game-on", active);
    if (!active) setStatus("playing");
    return () => document.body.classList.remove("game-on");
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const dpr = window.devicePixelRatio || 1;
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = false;
    };
    resize();
    window.scrollTo({ top: 0, behavior: "instant" });

    const navBottom = document.querySelector(".navbar")?.getBoundingClientRect().bottom ?? 60;
    const credits = document.querySelector("#credits");
    const pageBottom = credits ? credits.getBoundingClientRect().top + window.scrollY : document.documentElement.scrollHeight - 200;
    const { ledges, stars } = buildLevel(navBottom, window.innerWidth, pageBottom);
    setTotal(stars.length);

    const first = ledges[0];
    const p = {
      x: first.x + 20,
      y: first.y - 260,
      vx: 0,
      vy: 0,
      facing: 1,
      onGround: false,
      coyote: 0,
      jumpBuffer: 0,
      spawning: true, // waits for the first ledge to appear, then drops in
    };
    if (import.meta.env.DEV) window.__game = { p, stars, ledges }; // local testing only

    const keys = new Set();
    const sparks = [];
    let dom = pagePlatforms();
    let frame = 0;
    let state = "playing";
    let last = performance.now();
    let acc = 0;
    let raf;

    const isJump = (k) => k === " " || k === "ArrowUp" || k === "w";
    const onKeyDown = (e) => {
      if (["ArrowLeft", "ArrowRight", "ArrowUp", " "].includes(e.key)) e.preventDefault();
      if (state === "dead" && e.key === " ") return restart();
      if (isJump(e.key) && !keys.has(e.key)) p.jumpBuffer = JUMP_BUFFER;
      keys.add(e.key);
    };
    const onKeyUp = (e) => {
      keys.delete(e.key);
      if (isJump(e.key) && p.vy < -2.5) p.vy *= 0.55; // tap for a short hop
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    window.addEventListener("resize", resize);

    const update = () => {
      frame++;
      if (frame % 20 === 0) dom = pagePlatforms();
      const scroll = window.scrollY;
      const vh = window.innerHeight;

      // reveal ledges: spawn staircase one by one, the rest as they scroll into view
      ledges.forEach((l) => {
        const show = l.spawn >= 0 ? frame >= l.spawn * SPAWN_REVEAL : l.y - scroll < vh + 60;
        if (show) l.alpha = Math.min(1, l.alpha + 0.08);
      });

      if (p.spawning) {
        if (first.alpha < 1) return;
        p.spawning = false;
      }

      const left = keys.has("ArrowLeft") || keys.has("a");
      const right = keys.has("ArrowRight") || keys.has("d");
      if (left && !right) { p.vx = Math.max(p.vx - ACCEL, -MAX_RUN); p.facing = -1; }
      else if (right && !left) { p.vx = Math.min(p.vx + ACCEL, MAX_RUN); p.facing = 1; }
      else p.vx *= FRICTION;

      if (p.jumpBuffer > 0 && (p.onGround || p.coyote > 0)) {
        p.vy = JUMP;
        p.onGround = false;
        p.coyote = 0;
        p.jumpBuffer = 0;
      }
      p.jumpBuffer = Math.max(0, p.jumpBuffer - 1);

      p.vy = Math.min(p.vy + GRAVITY, MAX_FALL);
      p.x = Math.min(Math.max(0, p.x + p.vx), window.innerWidth - W);
      const prevBottom = p.y + H;
      p.y += p.vy;
      const wasGround = p.onGround;
      p.onGround = false;

      if (p.vy >= 0) {
        const solid = ledges.filter((l) => l.alpha > 0.5);
        for (const pl of solid.concat(dom)) {
          if (prevBottom <= pl.y + 1 && p.y + H >= pl.y && p.x + W - 6 > pl.x && p.x + 6 < pl.x + pl.w) {
            p.y = pl.y - H;
            p.vy = 0;
            p.onGround = true;
            break;
          }
        }
      }
      if (p.onGround) p.coyote = COYOTE;
      else if (wasGround) p.coyote = COYOTE;
      else p.coyote = Math.max(0, p.coyote - 1);

      // fell out of view (scroll down to follow the robot!)
      if (!p.onGround && p.y - scroll > vh + 60) {
        state = "dead";
        setStatus("dead");
        return;
      }

      const cx = p.x + W / 2;
      const cy = p.y + H / 2;
      stars.forEach((s) => {
        if (s.got || Math.hypot(cx - s.x, cy - s.y) > 24) return;
        s.got = true;
        for (let i = 0; i < 14; i++) {
          const a = Math.random() * Math.PI * 2;
          const v = 1 + Math.random() * 2.2;
          sparks.push({ x: s.x, y: s.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1 });
        }
        const n = stars.filter((st) => st.got).length;
        setFound(n);
        if (n === stars.length) {
          state = "won";
          setStatus("won");
        }
      });
    };

    const render = () => {
      const scroll = window.scrollY;
      const vh = window.innerHeight;
      const t = performance.now() / 1000;
      ctx.clearRect(0, 0, window.innerWidth, vh);
      ledges.forEach((l) => {
        const y = l.y - scroll;
        if (y > -20 && y < vh + 20) drawLedge(ctx, l.x, y, l.w, l.alpha);
      });
      stars.forEach((s) => {
        const y = s.y - scroll;
        if (!s.got && y > -30 && y < vh + 30) drawStar(ctx, s.x, y, t, s.seed);
      });
      sparks.forEach((s) => {
        s.x += s.vx; s.y += s.vy; s.vy += 0.05; s.life -= 0.025;
        ctx.globalAlpha = Math.max(0, s.life);
        ctx.fillStyle = "#ffd166";
        ctx.fillRect(s.x - 1.5, s.y - scroll - 1.5, 3, 3);
      });
      for (let i = sparks.length - 1; i >= 0; i--) if (sparks[i].life <= 0) sparks.splice(i, 1);
      ctx.globalAlpha = 1;
      if (state !== "dead" && !p.spawning) drawRobot(ctx, p.x, p.y - scroll, p, frame);
    };

    const loop = (now) => {
      raf = requestAnimationFrame(loop);
      acc += Math.min(now - last, 100);
      last = now;
      while (acc >= STEP) {
        if (state === "playing") update();
        acc -= STEP;
      }
      render();
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      window.removeEventListener("resize", resize);
    };
  }, [active, run, restart]);

  return (
    <>
      <div className="game-toggle-fixed">
        <div className="game-toggle-row">
          <button
            className={`game-toggle-btn${active ? " game-toggle-btn--on" : ""}`}
            onClick={(e) => {
              setActive((a) => !a);
              e.currentTarget.blur(); // so space jumps instead of pressing the button
            }}
            aria-pressed={active}
          >
            <span className="game-toggle-dot" />
            game mode
          </button>
          {active && (
            <button
              className="game-info-btn"
              aria-label="How to play"
              onMouseEnter={() => setShowInfo(true)}
              onMouseLeave={() => setShowInfo(false)}
              onFocus={() => setShowInfo(true)}
              onBlur={() => setShowInfo(false)}
            >
              i
            </button>
          )}
        </div>
        {active && showInfo && (
          <div className="game-info">
            <div className="game-info-title">how to play</div>
            <div className="game-info-row"><span className="game-key">← →</span><span>move</span></div>
            <div className="game-info-row"><span className="game-key">space</span><span>jump</span></div>
            <div className="game-info-row"><span className="game-key">scroll</span><span>explore</span></div>
            <div className="game-info-goal">find the {STAR_COUNT} stars scattered down the page</div>
          </div>
        )}
      </div>

      {active && (
        <>
          <canvas ref={canvasRef} className="game-canvas" />
          {status === "playing" && (
            <div className="star-counter">
              <span className="star-counter-pip" />
              <span>{found} / {total}</span>
            </div>
          )}
          {status === "dead" && (
            <div className="game-status game-status--dead" role="dialog" aria-label="You fell">
              <div className="game-status-title">you fell</div>
              <div className="game-status-sub">the stars drifted to new spots</div>
              <button className="game-status-btn" onClick={restart}>try again</button>
              <div className="game-status-hint">or press space</div>
            </div>
          )}
          {status === "won" && (
            <div className="game-status game-status--won" role="dialog" aria-label="You won">
              <div className="game-status-title">all stars found</div>
              <div className="game-status-sub">{total} / {total} collected</div>
              <button className="game-status-btn" onClick={restart}>play again</button>
            </div>
          )}
        </>
      )}
    </>
  );
}
