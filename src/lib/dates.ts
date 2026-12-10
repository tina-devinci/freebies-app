const MONTHS_SHORT = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const DOW_LONG = ["Dimanche", "Lundi", "Mardi", "Mercredi", "Jeudi", "Vendredi", "Samedi"];
const DOW_SHORT = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];

export interface WhenParts {
  date: Date | null;
  dow: string;
  day: string;
  month: string;
  hours: string;
  quand: string;
}

export function splitWhen(when: string): { head: string; tail: string } {
  const [head, ...rest] = when.split("·");
  return { head: head.trim(), tail: rest.join("·").trim() };
}

function startOfToday(): Date {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  return now;
}

// Labels follow the system clock: same day → « Aujourd'hui », next day → « Demain »,
// otherwise the concrete French date. So the site rolls over on its own each day.
export function dayLabel(iso: string, today = startOfToday()): string {
  const date = new Date(`${iso}T00:00:00`);
  const diff = Math.round((date.getTime() - today.getTime()) / 86_400_000);
  if (diff === 0) return "Aujourd’hui";
  if (diff === 1) return "Demain";
  return `${DOW_LONG[date.getDay()]} ${date.getDate()} ${MONTHS_SHORT[date.getMonth()]}`;
}

export function resolveWhen(when: string, iso?: string): string {
  if (!iso) return when;
  const { tail } = splitWhen(when);
  const label = dayLabel(iso);
  return tail ? `${label} · ${tail}` : label;
}

export function partsFromISO(iso: string, when: string): WhenParts {
  const date = new Date(`${iso}T00:00:00`);
  const { tail } = splitWhen(when);
  const month = MONTHS_SHORT[date.getMonth()];
  return {
    date,
    dow: DOW_SHORT[date.getDay()],
    day: String(date.getDate()),
    month: month.charAt(0).toUpperCase() + month.slice(1),
    hours: tail,
    quand: `${DOW_LONG[date.getDay()]} ${date.getDate()} ${month}${tail ? ` · ${tail}` : ""}`,
  };
}