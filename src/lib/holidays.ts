export type HolidayThemeId =
  | "christmas"
  | "new-year"
  | "lunar-new-year"
  | "spring"
  | "autumn";

export type HolidayConfig = {
  id: HolidayThemeId;
  label: string;
  icon: string;
};

const HOLIDAYS: Record<HolidayThemeId, HolidayConfig> = {
  christmas: {
    id: "christmas",
    label: "Christmas",
    icon: "🎄",
  },
  "new-year": {
    id: "new-year",
    label: "New Year",
    icon: "✨",
  },
  "lunar-new-year": {
    id: "lunar-new-year",
    label: "Lunar New Year",
    icon: "🏮",
  },
  spring: {
    id: "spring",
    label: "Spring",
    icon: "🌸",
  },
  autumn: {
    id: "autumn",
    label: "Autumn",
    icon: "🍂",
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
  return HOLIDAYS.autumn;
}
