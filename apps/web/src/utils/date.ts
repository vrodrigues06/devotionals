const formatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric"
});

export const formatLongDate = (date: Date): string => formatter.format(date);
