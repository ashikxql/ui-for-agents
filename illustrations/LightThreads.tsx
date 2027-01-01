"use client";

import * as React from "react";

type Props = {
  /** Any six-digit hex colour */
  color?: string;
  lines?: number;
  height?: number;
  /** 0 stops the motion, 1 is normal */
  speed?: number;
};

export function LightThreads({ color = "#3d82ff", lines = 90, height = 320, speed = 1 }: Props) {
  const ref = React.useRef<HTMLCanvasElement>(null);
  React.useEffect(() => {
    const cv = ref.current;
    const g = cv?.getContext("2d");
    if (!cv || !g) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches || speed === 0;
    const rgb = [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16)).join();
    let frame = 0, t = 2, last = 0, seen = true;
    const draw = () => {
      const r = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight;
      if (cv.width !== Math.round(w * r) || cv.height !== Math.round(h * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); }
      g.setTransform(r, 0, 0, r, 0, 0);
      g.clearRect(0, 0, w, h);
      for (let i = 0; i < lines; i++) {
        const u = (i / (lines - 1)) * 2 - 1;
        const shine = Math.pow(0.5 + 0.5 * Math.cos(u * 4 - t), 3);
        g.strokeStyle = `rgba(${rgb},${(0.1 + 0.75 * shine).toFixed(3)})`;
        g.beginPath();
        for (let x = 0; x <= w + 12; x += 12) {
          const d = x / w;
          const y = h / 2 + h * 0.4 * (u * (0.35 + 0.65 * Math.abs(Math.cos(d * 3.1 + t * 0.2))) + 0.3 * Math.sin(u * 3 + d * 5 + t));
          x ? g.lineTo(x, y) : g.moveTo(x, y);
        }
        g.stroke();
      }
    };
    const tick = (now: number) => {
      t += Math.min(0.05, (now - last) / 1000) * 0.5 * speed;
      last = now;
      draw();
      if (seen) frame = requestAnimationFrame(tick);
    };
    const size = new ResizeObserver(draw);
    size.observe(cv);
    // Rest while it is off screen.
    const view = new IntersectionObserver(([e]) => {
      seen = e.isIntersecting && !still;
      cancelAnimationFrame(frame);
      if (seen) frame = requestAnimationFrame((n) => { last = n; tick(n); });
    });
    view.observe(cv);
    return () => { cancelAnimationFrame(frame); size.disconnect(); view.disconnect(); };
  }, [color, lines, speed]);
  return <canvas ref={ref} aria-hidden="true" style={{ display: "block", width: "100%", height }} />;
}
