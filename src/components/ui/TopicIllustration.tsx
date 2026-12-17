"use client";

import React from "react";
import type { TopicCategory } from "@/types";

export function TopicIllustration({
  category,
  className = "w-14 h-14",
}: {
  category: TopicCategory;
  className?: string;
}) {
  if (category === "programming") {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <rect x="6" y="10" width="52" height="44" rx="14" fill="#F1F0FF" />
        <rect x="12" y="16" width="40" height="32" rx="10" fill="#635BFF" />
        <path
          d="M25 27L19 32L25 37"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M39 27L45 32L39 37"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M34 25L30 39" stroke="#A7F3D0" strokeWidth="2.6" strokeLinecap="round" />
      </svg>
    );
  }

  if (category === "algorithms") {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <rect x="6" y="10" width="52" height="44" rx="14" fill="#E9FAF7" />
        <path
          d="M20 22H44M32 22V42M20 42H44"
          stroke="#25B8A6"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="20" cy="22" r="6" fill="#25B8A6" />
        <circle cx="44" cy="22" r="6" fill="#635BFF" />
        <circle cx="32" cy="42" r="6" fill="#F3A64A" />
      </svg>
    );
  }

  if (category === "number-systems") {
    return (
      <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
        <rect x="6" y="10" width="52" height="44" rx="14" fill="#FFF6E9" />
        <rect x="13" y="17" width="17" height="14" rx="5" fill="#F3A64A" />
        <rect x="34" y="17" width="17" height="14" rx="5" fill="#635BFF" />
        <rect x="13" y="34" width="17" height="14" rx="5" fill="#25B8A6" />
        <rect x="34" y="34" width="17" height="14" rx="5" fill="#F3A64A" fillOpacity="0.4" />
        <text x="19" y="28" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="monospace">
          1
        </text>
        <text x="40" y="28" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="monospace">
          0
        </text>
        <text x="19" y="45" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="monospace">
          A
        </text>
        <text x="39" y="45" fill="#20243A" fontSize="11" fontWeight="700" fontFamily="monospace">
          F
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden="true">
      <rect x="6" y="10" width="52" height="44" rx="14" fill="#EEF2FF" />
      <rect x="14" y="18" width="36" height="8" rx="4" fill="#635BFF" />
      <rect x="14" y="29" width="24" height="8" rx="4" fill="#25B8A6" />
      <rect x="41" y="29" width="9" height="8" rx="4" fill="#CBD5E1" />
      <rect x="14" y="40" width="36" height="8" rx="4" fill="#F3A64A" />
    </svg>
  );
}

export function WelcomeHeroArtwork() {
  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full max-w-[300px] h-auto mx-auto"
      aria-hidden="true"
    >
      <circle cx="162" cy="98" r="76" fill="rgba(255,255,255,0.12)" />
      <circle cx="246" cy="52" r="22" fill="rgba(37,184,166,0.32)" />
      <circle cx="68" cy="144" r="18" fill="rgba(243,166,74,0.35)" />

      {/* Main floating card */}
      <rect
        x="76"
        y="34"
        width="168"
        height="118"
        rx="24"
        fill="rgba(255,255,255,0.96)"
      />
      <rect x="94" y="54" width="66" height="10" rx="5" fill="#635BFF" />
      <rect x="94" y="72" width="112" height="8" rx="4" fill="#E5E3FF" />
      <rect x="94" y="88" width="92" height="8" rx="4" fill="#E5E3FF" />

      {/* Binary pills */}
      <rect x="94" y="108" width="44" height="24" rx="10" fill="#E9FAF7" />
      <text
        x="104"
        y="124"
        fill="#158074"
        fontSize="11"
        fontWeight="700"
        fontFamily="monospace"
      >
        1011
      </text>
      <rect x="144" y="108" width="44" height="24" rx="10" fill="#FFF6E9" />
      <text
        x="154"
        y="124"
        fill="#B86B14"
        fontSize="11"
        fontWeight="700"
        fontFamily="monospace"
      >
        0x2F
      </text>

      {/* Floating chip left */}
      <rect x="34" y="64" width="58" height="50" rx="16" fill="#25B8A6" />
      <path
        d="M55 82L47 89L55 96M71 82L79 89L71 96"
        stroke="white"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Floating chip right */}
      <rect x="228" y="96" width="56" height="52" rx="16" fill="#F3A64A" />
      <circle cx="246" cy="116" r="5" fill="white" />
      <circle cx="266" cy="116" r="5" fill="white" />
      <circle cx="256" cy="134" r="5" fill="white" />
      <path d="M246 116L256 134L266 116" stroke="white" strokeWidth="2.4" />
    </svg>
  );
}
