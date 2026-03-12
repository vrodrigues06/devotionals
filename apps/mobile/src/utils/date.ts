const monthLabels = [
  "janeiro",
  "fevereiro",
  "marco",
  "abril",
  "maio",
  "junho",
  "julho",
  "agosto",
  "setembro",
  "outubro",
  "novembro",
  "dezembro"
] as const;

export const formatLongDate = (date: Date): string => {
  const monthLabel = monthLabels[date.getMonth()] ?? monthLabels[0];

  return `${String(date.getDate())} de ${monthLabel} de ${String(date.getFullYear())}`;
};
