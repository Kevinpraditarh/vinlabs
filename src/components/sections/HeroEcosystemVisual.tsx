"use client";

import React, { useEffect, useRef, useState } from "react";
import { useApp } from "@/context/AppContext";

interface Point3D {
  x: number;
  y: number;
  z: number;
  accent?: boolean;
  label?: string;
}

const PHI = (1 + Math.sqrt(5)) / 2;

// Regular icosahedron vertices (normalized) + inner core + orbital satellite nodes
const BASE_VERTICES: Point3D[] = [
  { x: -1, y: PHI, z: 0, accent: true, label: "SYS" },
  { x: 1, y: PHI, z: 0 },
  { x: -1, y: -PHI, z: 0 },
  { x: 1, y: -PHI, z: 0, accent: true, label: "API" },
  { x: 0, y: -1, z: PHI },
  { x: 0, y: 1, z: PHI, accent: true, label: "AI" },
  { x: 0, y: -1, z: -PHI },
  { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1, accent: true, label: "CLD" },
  { x: PHI, y: 0, z: 1 },
  { x: -PHI, y: 0, z: -1 },
  { x: -PHI, y: 0, z: 1, accent: true, label: "UX" },
].map((v) => {
  const len = Math.hypot(v.x, v.y, v.z);
  return { ...v, x: v.x / len, y: v.y / len, z: v.z / len };
});

// Precompute edges for icosahedron (vertices within distance ~1.06)
const EDGES: [number, number][] = [];
for (let i = 0; i < BASE_VERTICES.length; i++) {
  for (let j = i + 1; j < BASE_VERTICES.length; j++) {
    const a = BASE_VERTICES[i];
    const b = BASE_VERTICES[j];
    const dist = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
    if (dist < 1.15) {
      EDGES.push([i, j]);
    }
  }
}

// Inner octahedron core vertices
const CORE_VERTICES: Point3D[] = [
  { x: 0.45, y: 0, z: 0 },
  { x: -0.45, y: 0, z: 0 },
  { x: 0, y: 0.45, z: 0 },
  { x: 0, y: -0.45, z: 0 },
  { x: 0, y: 0, z: 0.45 },
  { x: 0, y: 0, z: -0.45 },
];

const CORE_EDGES: [number, number][] = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 2], [1, 3], [1, 4], [1, 5],
  [2, 4], [4, 3], [3, 5], [5, 2],
];

export function HeroEcosystemVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme, locale } = useApp();
  const [coords, setCoords] = useState({ rx: "18.4°", ry: "42.0°" });

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      targetMouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 1.4;
      targetMouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 1.4;
    };

    const onPointerLeave = () => {
      targetMouseX = 0;
      targetMouseY = 0;
    };

    container.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", resize);

    let angleY = 0.65;
    let angleX = 0.34;
    let pulseT = 0;
    let rafId = 0;
    let frameCount = 0;

    const isDark = theme === "dark";
    const lineColor = isDark ? "242, 243, 238" : "16, 18, 22";
    const limeColor = isDark ? "#D7FF64" : "#4C6B00";
    const limeRgb = isDark ? "215, 255, 100" : "76, 107, 0";
    const mutedColor = isDark ? "140, 155, 170" : "82, 96, 109";

    const project = (p: Point3D, rX: number, rY: number, scale: number, cx: number, cy: number) => {
      const cosY = Math.cos(rY);
      const sinY = Math.sin(rY);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.z * cosY + p.x * sinY;

      const cosX = Math.cos(rX);
      const sinX = Math.sin(rX);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = z1 * cosX + p.y * sinX;

      const perspective = 3.2 / (3.2 - z2);
      return {
        x: cx + x1 * scale * perspective,
        y: cy + y2 * scale * perspective,
        z: z2,
        scale: perspective,
        accent: p.accent,
        label: p.label,
      };
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.34;

      if (!reducedMotion) {
        angleY += 0.0038;
        angleX += 0.0012;
        pulseT += 0.012;
      }

      currentMouseX += (targetMouseX - currentMouseX) * 0.06;
      currentMouseY += (targetMouseY - currentMouseY) * 0.06;

      const finalRX = angleX + currentMouseY * 0.55;
      const finalRY = angleY + currentMouseX * 0.65;

      // Ambient subtle radial glow at center
      const grad = ctx.createRadialGradient(cx, cy, radius * 0.05, cx, cy, radius * 1.45);
      grad.addColorStop(0, `rgba(${limeRgb}, ${isDark ? 0.14 : 0.12})`);
      grad.addColorStop(0.55, `rgba(${lineColor}, ${isDark ? 0.025 : 0.02})`);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Precision orbital rings (2 tilted ellipses)
      ctx.save();
      ctx.translate(cx, cy);
      ctx.strokeStyle = `rgba(${lineColor}, 0.11)`;
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.32, radius * 0.44, -0.35 + currentMouseX * 0.08, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(${limeRgb}, 0.24)`;
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.ellipse(0, 0, radius * 1.18, radius * 1.18, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Inner octahedron core (reverse spin for depth)
      const coreProjected = CORE_VERTICES.map((v) =>
        project(v, -finalRX * 1.2, -finalRY * 1.35, radius, cx, cy)
      );
      ctx.lineWidth = 1;
      for (const [i, j] of CORE_EDGES) {
        const a = coreProjected[i];
        const b = coreProjected[j];
        const depthAlpha = Math.max(0.14, ((a.z + b.z) * 0.5 + 1.2) * 0.22);
        ctx.strokeStyle = `rgba(${limeRgb}, ${depthAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Outer icosahedron wireframe
      const projected = BASE_VERTICES.map((v) =>
        project(v, finalRX, finalRY, radius, cx, cy)
      );

      for (let idx = 0; idx < EDGES.length; idx++) {
        const [i, j] = EDGES[idx];
        const a = projected[i];
        const b = projected[j];
        const avgZ = (a.z + b.z) * 0.5;
        const alpha = Math.max(0.08, Math.min(0.55, (avgZ + 1.25) * 0.24));

        ctx.strokeStyle = `rgba(${lineColor}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = avgZ > 0.2 ? 1.2 : 0.85;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        // Data packet pulses along select edges
        if (!reducedMotion && idx % 6 === 0) {
          const t = (pulseT + idx * 0.17) % 1;
          const px = a.x + (b.x - a.x) * t;
          const py = a.y + (b.y - a.y) * t;
          ctx.fillStyle = limeColor;
          ctx.beginPath();
          ctx.arc(px, py, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Cross-links from accent outer nodes to inner core
      for (let i = 0; i < projected.length; i++) {
        const node = projected[i];
        if (node.accent) {
          const targetCore = coreProjected[i % coreProjected.length];
          ctx.strokeStyle = `rgba(${limeRgb}, 0.18)`;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(targetCore.x, targetCore.y);
          ctx.stroke();
        }
      }

      // Render vertices & technical coordinate tags
      for (const p of projected) {
        const isFront = p.z > -0.15;
        const r = p.accent ? (isFront ? 4.4 : 3.2) : isFront ? 2.6 : 1.8;

        if (p.accent) {
          ctx.fillStyle = `rgba(${limeRgb}, ${isFront ? 0.26 : 0.1})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 2.7, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = limeColor;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();

          if (p.label && isFront) {
            ctx.font = "600 10px ui-monospace, SFMono-Regular, monospace";
            ctx.fillStyle = `rgba(${mutedColor}, 0.95)`;
            ctx.fillText(p.label, p.x + 10, p.y + 3);
          }
        } else {
          ctx.fillStyle = `rgba(${lineColor}, ${isFront ? 0.82 : 0.3})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Occasional telemetry readout update (low frequency to avoid React overhead)
      frameCount++;
      if (!reducedMotion && frameCount % 20 === 0) {
        setCoords({
          rx: `${(((finalRX * 180) / Math.PI) % 360).toFixed(1)}°`,
          ry: `${(((finalRY * 180) / Math.PI) % 360).toFixed(1)}°`,
        });
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", resize);
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      data-cursor="interactive"
      className="relative aspect-square w-full max-w-[540px] border border-border-subtle bg-bg-surface/45"
    >
      {/* Technical Corner Brackets */}
      <span className="pointer-events-none absolute -top-px -left-px h-4 w-4 border-t-2 border-l-2 border-[#D7FF64]" />
      <span className="pointer-events-none absolute -top-px -right-px h-4 w-4 border-t-2 border-r-2 border-border-strong" />
      <span className="pointer-events-none absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-border-strong" />
      <span className="pointer-events-none absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-[#D7FF64]" />

      {/* Subtle architectural reticle overlay */}
      <svg
        viewBox="0 0 400 400"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
      >
        <line x1="200" y1="0" x2="200" y2="400" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 5" />
        <line x1="0" y1="200" x2="400" y2="200" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 5" />
        <circle cx="200" cy="200" r="158" fill="none" stroke="currentColor" strokeWidth="0.5" />
      </svg>

      {/* Interactive 3D Ecosystem Canvas */}
      <canvas
        ref={canvasRef}
        className="relative z-10 h-full w-full"
        aria-label={
          locale === "id"
            ? "Visualisasi interaktif 3D ekosistem teknologi terhubung Vinslab"
            : "Interactive 3D visualization of Vinslab connected technology ecosystem"
        }
      />

      {/* Top Left Telemetry Tag */}
      <div className="pointer-events-none absolute top-4 left-4 z-20 flex items-center gap-2 font-mono text-[0.65rem] uppercase tracking-[0.18em] text-fg-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-[#D7FF64]" />
        <span>VINSLAB // CORE MESH</span>
      </div>

      {/* Bottom Readout Strip */}
      <div className="pointer-events-none absolute inset-x-4 bottom-4 z-20 flex items-center justify-between border-t border-border-subtle pt-3 font-mono text-[0.66rem] text-fg-muted">
        <span>
          AX {coords.rx} / AY {coords.ry}
        </span>
        <span className="text-fg-secondary">
          {locale === "id" ? "6 DOMAIN TERHUBUNG" : "6 CONNECTED DOMAINS"}
        </span>
      </div>
    </div>
  );
}
