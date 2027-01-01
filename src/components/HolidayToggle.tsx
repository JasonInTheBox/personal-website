"use client";

import { useHolidayMode } from "@/lib/useHolidayMode";

type HolidayToggleProps = {
  className?: string;
};

export function HolidayToggle({ className = "" }: HolidayToggleProps) {
  const { enabled: holidayOn, toggle: toggleHoliday, holiday } = useHolidayMode();

  if (!holiday) return null;

  return (
    <button
      type="button"
      className={`holiday-toggle ${holidayOn ? "is-active" : ""} ${className}`.trim()}
      aria-pressed={holidayOn}
      onClick={toggleHoliday}
      title={`Toggle ${holiday.label} theme`}
    >
      <span aria-hidden="true">{holiday.icon}</span>
      <span>{holiday.label}</span>
    </button>
  );
}
