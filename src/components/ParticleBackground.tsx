import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Pause, Play } from "lucide-react";

/**
 * The living graph behind the site: pixel-square nodes drifting, edges between
 * neighbours, and messages passing along the edges (a nod to message passing in
 * graph neural networks). Near the pointer a node's neighbourhood lights up.
 *
 * Motion stops under prefers-reduced-motion (one still frame), while the tab is
 * hidden, and from the visible pause control, which also pauses every CSS loop
 * on the site through the `motion-paused` class on <html>.
 */

interface GNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  hub: boolean;
  flash: number;
}

interface Pulse {
  a: number;
  b: number;
  t: number;
  speed: number;
}

const STORAGE_KEY = "motion";

const readToken = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim();

export const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const location = useLocation();
  const [paused, setPaused] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "paused";
    } catch {
      return false;
    }
  });
  const pausedRef = useRef(paused);
  // The home page carries the graph at full strength; reading pages keep it quieter.
  const intensity = location.pathname === "/" ? 1 : 0.55;
  const intensityRef = useRef(intensity);
  intensityRef.current = intensity;

  useEffect(() => {
    pausedRef.current = paused;
    document.documentElement.classList.toggle("motion-paused", paused);
    try {
      localStorage.setItem(STORAGE_KEY, paused ? "paused" : "running");
    } catch {
      /* storage unavailable: the choice lasts for this visit */
    }
  }, [paused]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let accent = readToken("--color-accent");
    let ink = readToken("--color-ink-2");
    let width = 0;
    let height = 0;
    let nodes: GNode[] = [];
    let pulses: Pulse[] = [];
    let edges: [number, number, number][] = [];
    let frame = 0;
    let lastPulse = 0;
    const pointer = { x: -9999, y: -9999 };
    const R = () => (width < 640 ? 110 : 150);

    const build = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      accent = readToken("--color-accent");
      ink = readToken("--color-ink-2");

      const count = Math.min(90, Math.round((width * height) / (width < 640 ? 16000 : 19000)));
      nodes = Array.from({ length: count }, () => {
        const hub = Math.random() < 0.12;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.22,
          vy: (Math.random() - 0.5) * 0.22,
          size: hub ? 5 : Math.random() < 0.5 ? 3 : 4,
          hub,
          flash: 0,
        };
      });
      pulses = [];
    };

    const findEdges = () => {
      edges = [];
      const r = R();
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const d = Math.hypot(dx, dy);
          if (d < r) edges.push([i, j, d]);
        }
      }
    };

    const step = (now: number) => {
      nodes.forEach((n) => {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;
        n.flash = Math.max(0, n.flash - 0.02);
      });

      // A message leaves a random edge every ~0.5s and lights its target on arrival.
      if (now - lastPulse > 500 && edges.length) {
        const [a, b] = edges[Math.floor(Math.random() * edges.length)];
        pulses.push(Math.random() < 0.5 ? { a, b, t: 0, speed: 0.012 } : { a: b, b: a, t: 0, speed: 0.012 });
        lastPulse = now;
      }
      pulses = pulses.filter((p) => {
        p.t += p.speed;
        if (p.t >= 1) {
          nodes[p.b].flash = 1;
          return false;
        }
        return true;
      });
    };

    const draw = () => {
      const k = intensityRef.current;
      const r = R();
      ctx.clearRect(0, 0, width, height);

      // Edges: fainter with distance, brighter near the pointer.
      ctx.lineWidth = 1;
      ctx.strokeStyle = accent;
      edges.forEach(([i, j, d]) => {
        const a = nodes[i];
        const b = nodes[j];
        const mx = (a.x + b.x) / 2 - pointer.x;
        const my = (a.y + b.y) / 2 - pointer.y;
        const near = Math.max(0, 1 - Math.hypot(mx, my) / 220);
        ctx.globalAlpha = (0.22 + near * 0.4) * (1 - d / r) * k;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      });

      // Nodes: pixel squares, hubs and lit nodes glowing.
      nodes.forEach((n) => {
        const near = Math.max(0, 1 - Math.hypot(n.x - pointer.x, n.y - pointer.y) / 200);
        const lit = Math.max(n.flash, near);
        ctx.globalAlpha = (n.hub ? 0.75 : 0.4 + lit * 0.5) * k;
        ctx.fillStyle = n.hub || lit > 0.2 ? accent : ink;
        ctx.shadowColor = accent;
        ctx.shadowBlur = n.hub || lit > 0.2 ? 10 + lit * 10 : 0;
        const s = n.size + Math.round(lit * 2);
        ctx.fillRect(Math.round(n.x - s / 2), Math.round(n.y - s / 2), s, s);
      });

      // Messages in flight.
      ctx.fillStyle = accent;
      ctx.shadowColor = accent;
      ctx.shadowBlur = 14;
      ctx.globalAlpha = 0.95 * k;
      pulses.forEach((p) => {
        const a = nodes[p.a];
        const b = nodes[p.b];
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        ctx.fillRect(Math.round(x - 2), Math.round(y - 2), 4, 4);
      });
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      if (!pausedRef.current && !document.hidden && !reduce.matches) {
        step(now);
        findEdges();
        draw();
      }
      frame = requestAnimationFrame(loop);
    };

    const still = () => {
      findEdges();
      draw();
    };

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        build();
        still();
      }, 150);
    };
    const onPointer = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
    };
    const onLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    build();
    still();
    frame = requestAnimationFrame(loop);
    window.addEventListener("resize", onResize);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className="graph-bg" aria-hidden="true" />
      <button
        type="button"
        className="motion-toggle"
        aria-pressed={paused}
        onClick={() => setPaused((p) => !p)}
      >
        {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        {paused ? "resume motion" : "pause motion"}
      </button>
    </>
  );
};
