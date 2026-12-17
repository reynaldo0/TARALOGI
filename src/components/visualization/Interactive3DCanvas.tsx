"use client";

import React, { useEffect, useRef } from "react";

export type Model3DId = "cpu-architecture" | "ram-blocks" | "binary-tree";

type Point3D = { x: number; y: number; z: number };

type BoxSpec = {
  cx: number;
  cy: number;
  cz: number;
  w: number;
  h: number;
  d: number;
  color: string;
  stroke: string;
  label?: string;
};

type EdgeSpec = { from: Point3D; to: Point3D; color: string };
type NodeSpec = { pos: Point3D; r: number; color: string; label: string };

function rotatePoint(p: Point3D, rx: number, ry: number): Point3D {
  // Rotate Y
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  // Rotate X
  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

function project(p: Point3D, width: number, height: number, zoom: number) {
  const fov = 340 * zoom;
  const dist = 5.4;
  const scale = fov / (dist + p.z);
  return {
    x: width / 2 + p.x * scale,
    y: height / 2 - p.y * scale,
    scale,
    depth: p.z,
  };
}

function drawBox(
  ctx: CanvasRenderingContext2D,
  box: BoxSpec,
  rx: number,
  ry: number,
  w: number,
  h: number,
  zoom: number
) {
  const hw = box.w / 2;
  const hh = box.h / 2;
  const hd = box.d / 2;
  const verts: Point3D[] = [
    { x: box.cx - hw, y: box.cy - hh, z: box.cz - hd },
    { x: box.cx + hw, y: box.cy - hh, z: box.cz - hd },
    { x: box.cx + hw, y: box.cy + hh, z: box.cz - hd },
    { x: box.cx - hw, y: box.cy + hh, z: box.cz - hd },
    { x: box.cx - hw, y: box.cy - hh, z: box.cz + hd },
    { x: box.cx + hw, y: box.cy - hh, z: box.cz + hd },
    { x: box.cx + hw, y: box.cy + hh, z: box.cz + hd },
    { x: box.cx - hw, y: box.cy + hh, z: box.cz + hd },
  ];

  const rotated = verts.map((v) => rotatePoint(v, rx, ry));
  const projected = rotated.map((v) => project(v, w, h, zoom));

  const faces = [
    { idx: [0, 1, 2, 3], shade: 0.92 },
    { idx: [4, 5, 6, 7], shade: 1.0 },
    { idx: [0, 1, 5, 4], shade: 0.78 },
    { idx: [2, 3, 7, 6], shade: 1.08 },
    { idx: [1, 2, 6, 5], shade: 0.86 },
    { idx: [0, 3, 7, 4], shade: 0.82 },
  ];

  const sortedFaces = faces
    .map((f) => ({
      ...f,
      avgZ: f.idx.reduce((acc, i) => acc + rotated[i].z, 0) / 4,
    }))
    .sort((a, b) => b.avgZ - a.avgZ);

  for (const face of sortedFaces) {
    ctx.beginPath();
    face.idx.forEach((vi, i) => {
      const pt = projected[vi];
      if (i === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    });
    ctx.closePath();
    ctx.fillStyle = box.color;
    ctx.globalAlpha = Math.min(0.95, 0.62 * face.shade);
    ctx.fill();
    ctx.globalAlpha = 0.9;
    ctx.strokeStyle = box.stroke;
    ctx.lineWidth = 1.25;
    ctx.stroke();
  }

  if (box.label) {
    const center = project(
      rotatePoint({ x: box.cx, y: box.cy, z: box.cz }, rx, ry),
      w,
      h,
      zoom
    );
    ctx.globalAlpha = 1;
    ctx.font = "700 10px 'Plus Jakarta Sans', sans-serif";
    ctx.fillStyle = "#FFFFFF";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(box.label, center.x, center.y);
  }
}

export function Interactive3DCanvas({
  modelId,
  rotationX,
  rotationY,
  zoom,
  autoRotate,
  transparentBg,
  onDragDelta,
}: {
  modelId: Model3DId;
  rotationX: number;
  rotationY: number;
  zoom: number;
  autoRotate: boolean;
  transparentBg?: boolean;
  onDragDelta: (dx: number, dy: number) => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const draggingRef = useRef<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 0,
    y: 0,
  });
  const autoAngleRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

    const render = () => {
      if (autoRotate && !draggingRef.current.active) {
        autoAngleRef.current += 0.008;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (canvas.width !== Math.floor(rect.width * dpr) || canvas.height !== Math.floor(rect.height * dpr)) {
        canvas.width = Math.floor(rect.width * dpr);
        canvas.height = Math.floor(rect.height * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);
      const w = rect.width;
      const h = rect.height;

      ctx.clearRect(0, 0, w, h);

      if (!transparentBg) {
        const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.5, w * 0.72);
        grad.addColorStop(0, "#232952");
        grad.addColorStop(1, "#111529");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      }

      // Subtle floor grid
      const rx = rotationX;
      const ry = rotationY + autoAngleRef.current;

      ctx.strokeStyle = "rgba(123, 116, 255, 0.16)";
      ctx.lineWidth = 1;
      for (let g = -2; g <= 2; g += 1) {
        const p1 = project(rotatePoint({ x: g * 0.7, y: -1.15, z: -1.4 }, rx, ry), w, h, zoom);
        const p2 = project(rotatePoint({ x: g * 0.7, y: -1.15, z: 1.4 }, rx, ry), w, h, zoom);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();

        const q1 = project(rotatePoint({ x: -1.4, y: -1.15, z: g * 0.7 }, rx, ry), w, h, zoom);
        const q2 = project(rotatePoint({ x: 1.4, y: -1.15, z: g * 0.7 }, rx, ry), w, h, zoom);
        ctx.beginPath();
        ctx.moveTo(q1.x, q1.y);
        ctx.lineTo(q2.x, q2.y);
        ctx.stroke();
      }

      if (modelId === "cpu-architecture") {
        const boxes: BoxSpec[] = [
          { cx: 0, cy: -0.65, cz: 0, w: 2.3, h: 0.25, d: 2.1, color: "#313A66", stroke: "#7B74FF", label: "BUS SYSTEM" },
          { cx: -0.58, cy: 0.15, cz: 0.25, w: 0.9, h: 0.75, d: 0.85, color: "#635BFF", stroke: "#B4B0FF", label: "ALU" },
          { cx: 0.58, cy: 0.15, cz: 0.25, w: 0.9, h: 0.75, d: 0.85, color: "#25B8A6", stroke: "#A7F3D0", label: "CONTROL" },
          { cx: 0, cy: 0.3, cz: -0.65, w: 1.5, h: 0.5, d: 0.55, color: "#F3A64A", stroke: "#FDE68A", label: "L1 CACHE" },
        ];
        const sorted = boxes
          .map((b) => ({
            b,
            z: rotatePoint({ x: b.cx, y: b.cy, z: b.cz }, rx, ry).z,
          }))
          .sort((a, b) => b.z - a.z);
        sorted.forEach(({ b }) => drawBox(ctx, b, rx, ry, w, h, zoom));
      } else if (modelId === "ram-blocks") {
        const boxes: BoxSpec[] = [
          { cx: 0, cy: -0.72, cz: 0, w: 2.1, h: 0.32, d: 1.2, color: "#F3A64A", stroke: "#FDE68A", label: "0x00000 · OS" },
          { cx: 0, cy: -0.22, cz: 0, w: 2.1, h: 0.32, d: 1.2, color: "#635BFF", stroke: "#C7C3FF", label: "0x10000 · PROSES A" },
          { cx: 0, cy: 0.28, cz: 0, w: 2.1, h: 0.32, d: 1.2, color: "#25B8A6", stroke: "#99F6E4", label: "0x20000 · STACK" },
          { cx: 0, cy: 0.78, cz: 0, w: 2.1, h: 0.32, d: 1.2, color: "#3A4268", stroke: "#94A3B8", label: "0x30000 · KOSONG" },
        ];
        const sorted = boxes
          .map((b) => ({
            b,
            z: rotatePoint({ x: b.cx, y: b.cy, z: b.cz }, rx, ry).z,
          }))
          .sort((a, b) => b.z - a.z);
        sorted.forEach(({ b }) => drawBox(ctx, b, rx, ry, w, h, zoom));
      } else {
        // Binary Tree 3D
        const nodes: NodeSpec[] = [
          { pos: { x: 0, y: 0.9, z: 0 }, r: 20, color: "#635BFF", label: "50" },
          { pos: { x: -0.85, y: 0.1, z: 0.25 }, r: 17, color: "#25B8A6", label: "30" },
          { pos: { x: 0.85, y: 0.1, z: -0.25 }, r: 17, color: "#25B8A6", label: "70" },
          { pos: { x: -1.3, y: -0.7, z: 0.5 }, r: 15, color: "#F3A64A", label: "20" },
          { pos: { x: -0.4, y: -0.7, z: 0.1 }, r: 15, color: "#F3A64A", label: "40" },
          { pos: { x: 0.45, y: -0.7, z: -0.1 }, r: 15, color: "#F3A64A", label: "60" },
          { pos: { x: 1.3, y: -0.7, z: -0.5 }, r: 15, color: "#F3A64A", label: "80" },
        ];
        const edges: EdgeSpec[] = [
          { from: nodes[0].pos, to: nodes[1].pos, color: "rgba(180,176,255,0.65)" },
          { from: nodes[0].pos, to: nodes[2].pos, color: "rgba(180,176,255,0.65)" },
          { from: nodes[1].pos, to: nodes[3].pos, color: "rgba(153,246,228,0.6)" },
          { from: nodes[1].pos, to: nodes[4].pos, color: "rgba(153,246,228,0.6)" },
          { from: nodes[2].pos, to: nodes[5].pos, color: "rgba(153,246,228,0.6)" },
          { from: nodes[2].pos, to: nodes[6].pos, color: "rgba(153,246,228,0.6)" },
        ];

        edges.forEach((edge) => {
          const p1 = project(rotatePoint(edge.from, rx, ry), w, h, zoom);
          const p2 = project(rotatePoint(edge.to, rx, ry), w, h, zoom);
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = edge.color;
          ctx.lineWidth = 2.2;
          ctx.stroke();
        });

        const sortedNodes = nodes
          .map((n) => ({
            n,
            rot: rotatePoint(n.pos, rx, ry),
          }))
          .sort((a, b) => b.rot.z - a.rot.z);

        sortedNodes.forEach(({ n, rot }) => {
          const pt = project(rot, w, h, zoom);
          const rad = Math.max(10, (n.r * pt.scale) / 68);
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, rad, 0, Math.PI * 2);
          ctx.fillStyle = n.color;
          ctx.globalAlpha = 0.95;
          ctx.fill();
          ctx.strokeStyle = "#FFFFFF";
          ctx.lineWidth = 1.6;
          ctx.stroke();

          ctx.fillStyle = "#FFFFFF";
          ctx.font = "700 11px 'Plus Jakarta Sans', sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(n.label, pt.x, pt.y);
        });
      }

      ctx.restore();
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => window.cancelAnimationFrame(rafId);
  }, [modelId, rotationX, rotationY, zoom, autoRotate, transparentBg]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Kanvas visualisasi 3D interaktif yang dapat diputar dan diperbesar"
      onPointerDown={(e) => {
        draggingRef.current = { active: true, x: e.clientX, y: e.clientY };
        (e.currentTarget as HTMLCanvasElement).setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (!draggingRef.current.active) return;
        const dx = e.clientX - draggingRef.current.x;
        const dy = e.clientY - draggingRef.current.y;
        draggingRef.current = { active: true, x: e.clientX, y: e.clientY };
        onDragDelta(dx, dy);
      }}
      onPointerUp={() => {
        draggingRef.current.active = false;
      }}
      onPointerCancel={() => {
        draggingRef.current.active = false;
      }}
      className="h-full w-full touch-none cursor-grab active:cursor-grabbing"
    />
  );
}
