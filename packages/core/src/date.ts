const DAY_IN_MS = 24 * 60 * 60 * 1000;

const pad = (value: number): string => value.toString().padStart(2, "0");

export const toDateKey = (date: Date): string =>
  `${String(date.getFullYear())}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

export const getDayIndex = (date: Date): number => {
  const normalizedDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return Math.floor(normalizedDate.getTime() / DAY_IN_MS);
};
