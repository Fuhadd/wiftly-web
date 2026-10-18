import { site } from "./site";

/** Milliseconds from `now` until the next monthly draw. */
export function msUntilNextDraw(now: number = Date.now()): number {
  const { dayOfMonth, hour, utcOffset } = site.draw;
  const offset = utcOffset * 3_600_000;
  const local = new Date(now + offset);

  const drawAt = (year: number, month: number) => {
    const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
    const day = dayOfMonth === "last" ? lastDay : Math.min(dayOfMonth, lastDay);
    return Date.UTC(year, month, day, hour) - offset;
  };

  const year = local.getUTCFullYear();
  const month = local.getUTCMonth();
  let next = drawAt(year, month);
  if (next <= now) next = drawAt(year, month + 1);
  return next - now;
}
