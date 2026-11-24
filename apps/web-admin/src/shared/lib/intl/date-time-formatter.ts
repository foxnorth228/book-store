const formatters = new Map<string, Intl.DateTimeFormat>();

export function formatDateTime(value: string | null, locale: string): string {
  if (!value) return "—";

  let formatter = formatters.get(locale);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeStyle: "short" });
    formatters.set(locale, formatter);
  }

  return formatter.format(new Date(value));
}
