// Background dot grid that bends around the cursor (lens / warp effect)
// and sends a shockwave on click.
// Disabled on touch devices and for users who prefer reduced motion.

const CONFIG = {
  gap: 28, // distance between dots, px
  dotSize: 2, // px
  baseOpacity: 0.09, // opacity of dots far from the cursor
  activeOpacity: 0.35, // opacity of dots right next to the cursor
  color: "255, 255, 255",

  radius: 160, // cursor influence radius, px
  strength: 38, // how far dots are pushed away from the cursor, px
  stiffness: 0.08, // spring force pulling dots to their target
  damping: 0.82, // velocity damping (lower = less wobble)

  // click shockwave
  waveSpeed: 9, // px per frame
  waveWidth: 60, // thickness of the wave ring, px
  waveForce: 4.5, // impulse applied to dots
  waveMaxRadius: 900,
};

const initCursorField = () => {
  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)",
  ).matches;
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  if (!finePointer || reducedMotion) return;

  const canvas = document.createElement("canvas");
  canvas.className = "cursor-particles";
  canvas.setAttribute("aria-hidden", "true");
  document.body.prepend(canvas);

  const ctx = canvas.getContext("2d");
  let dots = [];
  let waves = [];
  let mouse = null;
  let rafId = null;
  let width = 0;
  let height = 0;

  const buildGrid = () => {
    dots = [];
    const offsetX = (width % CONFIG.gap) / 2;
    const offsetY = (height % CONFIG.gap) / 2;
    for (let y = offsetY; y <= height; y += CONFIG.gap) {
      for (let x = offsetX; x <= width; x += CONFIG.gap) {
        dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0 });
      }
    }
  };

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    buildGrid();
    start();
  };

  const step = () => {
    let motion = 0;

    // grow shockwaves
    for (let i = waves.length - 1; i >= 0; i--) {
      waves[i].r += CONFIG.waveSpeed;
      if (waves[i].r > CONFIG.waveMaxRadius) waves.splice(i, 1);
    }

    ctx.clearRect(0, 0, width, height);

    for (const d of dots) {
      let tx = d.ox;
      let ty = d.oy;
      let glow = 0;

      // bend: push the dot's target away from the cursor
      if (mouse) {
        const dx = d.ox - mouse.x;
        const dy = d.oy - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < CONFIG.radius && dist > 0.001) {
          const f = 1 - dist / CONFIG.radius;
          const push = f * f * CONFIG.strength;
          tx += (dx / dist) * push;
          ty += (dy / dist) * push;
          glow = f;
        }
      }

      // shockwave impulse
      for (const w of waves) {
        const dx = d.x - w.x;
        const dy = d.y - w.y;
        const dist = Math.hypot(dx, dy);
        const delta = Math.abs(dist - w.r);
        if (delta < CONFIG.waveWidth && dist > 0.001) {
          const fade = 1 - w.r / CONFIG.waveMaxRadius;
          const f =
            (1 - delta / CONFIG.waveWidth) * CONFIG.waveForce * fade * 0.1;
          d.vx += (dx / dist) * f;
          d.vy += (dy / dist) * f;
          glow = Math.max(glow, (1 - delta / CONFIG.waveWidth) * fade);
        }
      }

      // spring physics
      d.vx = (d.vx + (tx - d.x) * CONFIG.stiffness) * CONFIG.damping;
      d.vy = (d.vy + (ty - d.y) * CONFIG.stiffness) * CONFIG.damping;
      d.x += d.vx;
      d.y += d.vy;
      motion = Math.max(motion, Math.abs(d.vx) + Math.abs(d.vy));

      const alpha =
        CONFIG.baseOpacity + (CONFIG.activeOpacity - CONFIG.baseOpacity) * glow;
      ctx.fillStyle = `rgba(${CONFIG.color}, ${alpha})`;
      ctx.fillRect(d.x, d.y, CONFIG.dotSize, CONFIG.dotSize);
    }

    // keep animating while something moves; stop when the grid is at rest
    rafId = motion > 0.01 || waves.length ? requestAnimationFrame(step) : null;
  };

  const start = () => {
    if (!rafId) rafId = requestAnimationFrame(step);
  };

  window.addEventListener("resize", resize);
  window.addEventListener(
    "mousemove",
    (e) => {
      mouse = { x: e.clientX, y: e.clientY };
      start();
    },
    { passive: true },
  );
  document.documentElement.addEventListener("mouseleave", () => {
    mouse = null;
    start();
  });
  window.addEventListener("mousedown", (e) => {
    waves.push({ x: e.clientX, y: e.clientY, r: 0 });
    start();
  });

  resize();
};

initCursorField();
