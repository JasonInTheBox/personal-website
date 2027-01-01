"use client";

import type { CSSProperties } from "react";
import type { HolidayThemeId } from "@/lib/holidays";
import { useHolidayMode } from "@/lib/useHolidayMode";

// Left offsets in %, outermost first: small screens only show the first four pieces.
const EDGE_POSITIONS = [1, 97, 4, 93, 6, 95, 2.5, 92];
const SPARKLE_TOPS = [14, 22, 62, 74, 38, 48, 86, 6];
const LIGHT_SWAGS = 6;
const BULBS_PER_SWAG = 5;
const LANTERNS = 4;

function FallingPieces({ emoji, seconds }: { emoji: string[]; seconds: number }) {
  return EDGE_POSITIONS.map((left, i) => {
    const duration = seconds + ((i * 2) % 5) * 1.5;

    return (
      <span
        key={left}
        className="holiday-piece"
        style={
          {
            "--i": i,
            left: `${left}%`,
            fontSize: `${1 + ((i * 2) % 3) * 0.25}rem`,
            animationDuration: `${duration}s`,
            // Negative, so pieces are already spread down the page when the theme turns on.
            animationDelay: `${-((i * 0.37) % 1) * duration}s`,
          } as CSSProperties
        }
      >
        <span className="holiday-sway">
          <span className="holiday-turn">{emoji[i % emoji.length]}</span>
        </span>
      </span>
    );
  });
}

function Sparkles() {
  return EDGE_POSITIONS.map((left, i) => (
    <span
      key={left}
      className="holiday-sparkle"
      style={{
        left: `${left}%`,
        top: `${SPARKLE_TOPS[i]}%`,
        fontSize: `${1 + (i % 3) * 0.3}rem`,
        animationDuration: `${3.4 + (i % 4) * 0.7}s`,
        animationDelay: `${i * -1.1}s`,
      }}
    >
      ✨
    </span>
  ));
}

function Lanterns() {
  return Array.from({ length: LANTERNS }, (_, i) => (
    <span key={i} className="holiday-lantern">
      🏮
    </span>
  ));
}

function StringLights() {
  return (
    <div className="holiday-lights">
      {Array.from({ length: LIGHT_SWAGS }, (_, swag) => (
        <div key={swag} className="light-swag">
          <svg viewBox="0 0 100 40" preserveAspectRatio="none">
            <path d="M0 1Q50 67 100 1" vectorEffect="non-scaling-stroke" />
          </svg>
          {Array.from({ length: BULBS_PER_SWAG }, (_, i) => {
            const x = (i + 0.5) / BULBS_PER_SWAG;
            // Same curve as the wire path above, as a share of its 40-unit height.
            const y = 1 + 132 * x * (1 - x);

            return (
              <span
                key={i}
                className={`bulb bulb-${(swag * BULBS_PER_SWAG + i) % 4}`}
                style={{ left: `${x * 100}%`, top: `${((y / 40) * 100).toFixed(1)}%` }}
              />
            );
          })}
        </div>
      ))}
    </div>
  );
}

function ThemeEffects({ id }: { id: HolidayThemeId }) {
  switch (id) {
    case "christmas":
      return (
        <>
          <StringLights />
          <FallingPieces emoji={["❄️"]} seconds={24} />
        </>
      );
    case "new-year":
      return <Sparkles />;
    case "lunar-new-year":
      return <Lanterns />;
    case "spring":
      return <FallingPieces emoji={["🌸"]} seconds={18} />;
    case "autumn":
      return <FallingPieces emoji={["🍂", "🍁"]} seconds={14} />;
  }
}

export function HolidayEffects() {
  const { enabled, holiday } = useHolidayMode();

  if (!enabled || !holiday) return null;

  return (
    <div className={`holiday-overlay holiday-overlay-${holiday.id}`} aria-hidden="true">
      <ThemeEffects id={holiday.id} />
    </div>
  );
}
