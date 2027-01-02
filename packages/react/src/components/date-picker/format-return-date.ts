import { format } from "date-fns/format";
import { parseISO } from "date-fns/parseISO";

export function formatReturnDate(dateValue: string, dateFormat: string): string {
  const date = parseISO(dateValue + "T12:00:00");

  if (/^\d{4}-\d{2}-\d{2}$/.test(dateValue) && date.getFullYear() > 0) {
    return format(date, dateFormat);
  }

  throw new Error("Enter a date in YYYY-MM-DD format.");
}
