"use client";

import React from "react";

export function HeroWaveDivider({
  fillClass = "fill-canvas",
  className = "",
}: {
  fillClass?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 430 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`block w-full h-10 ${className}`}
    >
      <path
        d="M0 24C74 52 146 0 232 22C318 44 374 36 430 14V52H0V24Z"
        className={fillClass}
      />
    </svg>
  );
}

export function CardWaveAccent({
  className = "",
  color = "rgba(255,255,255,0.14)",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      viewBox="0 0 400 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M0 78C68 38 142 104 228 66C306 32 356 42 400 20V120H0V78Z"
        fill={color}
      />
      <path
        d="M0 96C84 68 174 114 272 82C334 62 374 66 400 54V120H0V96Z"
        fill={color}
        opacity="0.65"
      />
    </svg>
  );
}

export function SoftBlob({
  className = "",
  tone = "primary",
}: {
  className?: string;
  tone?: "primary" | "teal" | "amber";
}) {
  const fill =
    tone === "teal"
      ? "rgba(37, 184, 166, 0.16)"
      : tone === "amber"
      ? "rgba(243, 166, 74, 0.18)"
      : "rgba(99, 91, 255, 0.14)";

  return (
    <svg
      viewBox="0 0 200 200"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        fill={fill}
        d="M47.4,-66.2C60.5,-57.5,69.5,-42.3,74.2,-26.1C78.9,-9.9,79.2,7.4,73.2,22.3C67.1,37.3,54.8,49.8,40.4,59.4C26,68.9,9.6,75.4,-6.8,75.1C-23.3,74.8,-39.7,67.8,-52.5,56.4C-65.3,45,-74.4,29.3,-77.1,12.4C-79.8,-4.5,-76.1,-22.6,-66.5,-37C-56.9,-51.4,-41.4,-62.2,-25.4,-69.8C-9.4,-77.3,7.1,-81.7,22.2,-78.7C37.2,-75.6,34.3,-74.9,47.4,-66.2Z"
        transform="translate(100 100)"
      />
    </svg>
  );
}
