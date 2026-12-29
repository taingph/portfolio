"use client";

import { useEffect, useRef, useState } from "react";

type Point = [number, number];

const shift = (points: Point[], dx: number): Point[] =>
  points.map(([x, y]) => [x + dx, y]);

/** Letter outlines on a 220-unit cap height. Later contours in a letter are holes. */
const LETTERS: { contours: Point[][]; accent: boolean }[] = [
  {
    accent: false,
    contours: [
      [[0, 0], [170, 0], [170, 42], [107, 42], [107, 220], [63, 220], [63, 42], [0, 42]],
    ],
  },
  {
    accent: true,
    contours: [
      shift(
        [[0, 220], [78, 0], [122, 0], [200, 220], [154, 220], [140, 176], [60, 176], [46, 220]],
        138,
      ),
      shift([[100, 50], [73, 136], [127, 136]], 138),
    ],
  },
  { accent: true, contours: [shift([[0, 0], [44, 0], [44, 220], [0, 220]], 366)] },
];

/** Slabs from front to back: face, side seen from above, side seen from the right. */
const SLABS = [
  { face: "", top: "#7cc4ff", side: "#3a93f2" },
  { face: "#2f6bff", top: "#4a80ff", side: "#1d49dc" },
  { face: "#2150e0", top: "#2c5ae6", side: "#1637a6" },
  { face: "#183ab0", top: "#1f43bd", side: "#0f2572" },
];
const THICKNESS = 9;

const toPath = (points: Point[], ox: number, oy: number) =>
  points
    .map(([x, y], i) => `${i ? "L" : "M"}${(x + ox).toFixed(1)} ${(y + oy).toFixed(1)}`)
    .join("") + "Z";

function signedArea(points: Point[]) {
  return points.reduce((sum, [x, y], i) => {
    const [nx, ny] = points[(i + 1) % points.length];
    return sum + x * ny - nx * y;
  }, 0);
}

/** "TAI" as stacked slabs. The stack fans out and leans towards the pointer. */
export default function ExtrudedName() {
  const ref = useRef<SVGSVGElement>(null);
  const [pose, setPose] = useState({ x: 0, y: 0, spread: 0 });

  useEffect(() => {
    const area = ref.current?.closest("section");
    const target = { x: 0, y: 0, spread: 1 };
    const current = { x: 0, y: 0, spread: 0 };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let last = 0;

    // Close a fixed share of the remaining distance per unit of time, so the letters
    // glide to rest at the same speed on 60 Hz and 144 Hz screens.
    const step = (now: number) => {
      const elapsed = last ? Math.min(now - last, 50) : 16;
      last = now;
      let moving = false;
      for (const key of ["x", "y", "spread"] as const) {
        const distance = target[key] - current[key];
        const settled = still || Math.abs(distance) < 0.001;
        current[key] = settled
          ? target[key]
          : current[key] + distance * (1 - Math.exp(-elapsed / (key === "spread" ? 320 : 180)));
        moving ||= !settled;
      }
      setPose({ ...current });
      frame = moving ? requestAnimationFrame(step) : 0;
      if (!moving) last = 0;
    };
    const start = () => {
      if (!frame) frame = requestAnimationFrame(step);
    };
    const move = (event: PointerEvent) => {
      if (still || event.pointerType !== "mouse") return;
      target.x = event.clientX / window.innerWidth - 0.5;
      target.y = event.clientY / window.innerHeight - 0.5;
      start();
    };
    const leave = () => {
      target.x = 0;
      target.y = 0;
      start();
    };

    start();
    area?.addEventListener("pointermove", move);
    area?.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      area?.removeEventListener("pointermove", move);
      area?.removeEventListener("pointerleave", leave);
    };
  }, []);

  const direction: Point = [0.78 + pose.x * 0.5, -0.62 + pose.y * 0.3];
  const gap = 6 + Math.hypot(pose.x, pose.y) * 6;

  return (
    <svg ref={ref} className="extruded" viewBox="0 -58 474 280" aria-hidden="true">
      <defs>
        <linearGradient id="face-accent" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d6ecff" />
          <stop offset="1" stopColor="#58b2ff" />
        </linearGradient>
      </defs>
      {SLABS.map((slab, i) => {
        const near = i * (THICKNESS + gap) * pose.spread;
        const far = near + THICKNESS * pose.spread;
        const at = (d: number): Point => [direction[0] * d, direction[1] * d];
        const [nx, ny] = at(near);
        const [fx, fy] = at(far);
        return (
          <g key={i}>
            {LETTERS.map((letter, l) => (
              <g key={l}>
                {letter.contours.flatMap((contour, c) => {
                  // Outward normals flip for holes, and with the winding of the outline.
                  const turn = Math.sign(signedArea(contour)) * (c ? -1 : 1);
                  return contour.map(([ax, ay], e) => {
                    const [bx, by] = contour[(e + 1) % contour.length];
                    const normal: Point = [(by - ay) * turn, (ax - bx) * turn];
                    if (normal[0] * direction[0] + normal[1] * direction[1] <= 0) return null;
                    const isTop = -normal[1] > Math.abs(normal[0]);
                    const fill = isTop ? slab.top : slab.side;
                    return (
                      <polygon
                        key={`${c}-${e}`}
                        points={[
                          [ax + nx, ay + ny],
                          [bx + nx, by + ny],
                          [bx + fx, by + fy],
                          [ax + fx, ay + fy],
                        ]
                          .map((p) => p.map((v) => v.toFixed(1)).join(","))
                          .join(" ")}
                        fill={fill}
                        stroke={fill}
                        strokeWidth="0.6"
                      />
                    );
                  });
                })}
                <path
                  d={letter.contours.map((contour) => toPath(contour, nx, ny)).join("")}
                  fillRule="evenodd"
                  fill={slab.face || (letter.accent ? "url(#face-accent)" : "#f3f6fc")}
                />
              </g>
            ))}
          </g>
        );
      }).reverse()}
    </svg>
  );
}
