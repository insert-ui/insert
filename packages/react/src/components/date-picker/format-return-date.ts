import { format } from "date-fns/format";

export function formatReturnDate(dateValue: string, dateFormat: string): string {
  if (!/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(dateValue)) {
    throw new Error("Enter a date in YYYY-MM-DD format.");
  }

  return format(new Date(dateValue + "T12:00:00"), dateFormat);
}
