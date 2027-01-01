"use client";

import { useHolidayMode } from "@/lib/useHolidayMode";

const PARTICLE_COUNT = 16;
const TOP_BULBS = 18;
const SIDE_BULBS = 10;

export function HolidayEffects() {
  const { enabled, holiday } = useHolidayMode();

  if (!enabled || !holiday) return null;

  return (
    <div className={`holiday-overlay holiday-overlay-${holiday.id}`} aria-hidden="true">
      {holiday.id === "christmas" ? (
        <>
          <div className="holiday-lights holiday-lights-top">
            {Array.from({ length: TOP_BULBS }).map((_, i) => (
              <span key={`top-${i}`} className={`bulb bulb-${i % 4}`} />
            ))}
          </div>
          <div className="holiday-lights holiday-lights-left">
            {Array.from({ length: SIDE_BULBS }).map((_, i) => (
              <span key={`left-${i}`} className={`bulb bulb-${(i + 1) % 4}`} />
            ))}
          </div>
          <div className="holiday-lights holiday-lights-right">
            {Array.from({ length: SIDE_BULBS }).map((_, i) => (
              <span key={`right-${i}`} className={`bulb bulb-${(i + 2) % 4}`} />
            ))}
          </div>
        </>
      ) : (
        <div className="holiday-ribbon" />
      )}

      <div className="holiday-particles">
        {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
          <span
            key={`p-${i}`}
            className="holiday-particle"
            style={{
              left: `${(i * 6.25 + 2) % 98}%`,
              animationDelay: `${(i * 0.7) % 7}s`,
              animationDuration: `${8 + (i % 5) * 1.8}s`,
              fontSize: `${0.75 + (i % 3) * 0.22}rem`,
            }}
          >
            {holiday.particleChar}
          </span>
        ))}
      </div>
    </div>
  );
}
