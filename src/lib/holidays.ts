export type HolidayThemeId =
  | "christmas"
  | "new-year"
  | "lunar-new-year"
  | "spring"
  | "halloween"
  | "thanksgiving";

export type HolidayConfig = {
  id: HolidayThemeId;
  label: string;
  icon: string;
  particleChar: string;
};

const HOLIDAYS: Record<HolidayThemeId, HolidayConfig> = {
  christmas: {
    id: "christmas",
    label: "Christmas",
    icon: "🎄",
    particleChar: "❄",
  },
  "new-year": {
    id: "new-year",
    label: "New Year",
    icon: "✨",
    particleChar: "✦",
  },
  "lunar-new-year": {
    id: "lunar-new-year",
    label: "Lunar New Year",
    icon: "🏮",
    particleChar: "✦",
  },
  spring: {
    id: "spring",
    label: "Spring",
    icon: "🌸",
    particleChar: "❀",
  },
  halloween: {
    id: "halloween",
    label: "Autumn",
    icon: "🎃",
    particleChar: "🍂",
  },
  thanksgiving: {
    id: "thanksgiving",
    label: "Thanksgiving",
    icon: "🍁",
    particleChar: "🍁",
  },
};

/**
 * Returns the active or nearest upcoming holiday theme, or null in summer (June to August), which has none.
 */
export function getNearestHoliday(date: Date = new Date()): HolidayConfig | null {
  const month = date.getMonth() + 1; // 1-12
  const day = date.getDate();

  if (month === 12 && day <= 26) return HOLIDAYS.christmas;
  if ((month === 12 && day >= 27) || (month === 1 && day <= 10)) return HOLIDAYS["new-year"];
  if ((month === 1 && day >= 11) || (month === 2 && day <= 22)) return HOLIDAYS["lunar-new-year"];
  if (month <= 5) return HOLIDAYS.spring;
  if (month <= 8) return null;
  if (month === 11) return HOLIDAYS.thanksgiving;
  return HOLIDAYS.halloween;
}
