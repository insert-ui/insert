import { format } from "date-fns/format";

const timePattern = /^([01]\d|2[0-3]):[0-5]\d(:[0-5]\d(\.\d{1,3})?)?$/;

export function formatReturnTime(timeValue: string, timeFormat: string): string {
  if (!timePattern.test(timeValue)) {
    throw new Error(
      "[Paste Time Picker]: Please make sure timeValue string matches HH:mm OR HH:mm:ss OR HH:mm:ss.SSS format",
    );
  }

  // Keep Paste's reference date for patterns that include a date or time zone.
  return format(new Date("2021-06-18T" + timeValue), timeFormat);
}
