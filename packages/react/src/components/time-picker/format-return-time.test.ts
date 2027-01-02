import { expect, test } from "bun:test";
import { formatReturnTime } from "./format-return-time.ts";

test("formats native time values with date-fns tokens", () => {
  expect(formatReturnTime("00:00", "hh:mm aa")).toBe("12:00 AM");
  expect(formatReturnTime("13:30:04", "hh:mm:ss.SSS aa")).toBe("01:30:04.000 PM");
  expect(formatReturnTime("23:59:59.1", "HH:mm:ss.SSS")).toBe("23:59:59.100");
  expect(formatReturnTime("12:00:00.012", "SSS")).toBe("012");
  expect(formatReturnTime("14:52", "yyyy-MM-dd 'at' HH:mm")).toBe("2021-06-18 at 14:52");
});

test("rejects incomplete times, invalid clock values and timestamps", () => {
  for (const value of [
    "",
    "9:30",
    "24:00",
    "00:60",
    "12:00:60",
    "00:00:00.1234",
    "2022-03-01T03:35Z",
  ]) {
    expect(() => formatReturnTime(value, "HH:mm")).toThrow(Error);
  }

  expect(() => formatReturnTime("13:30", "HH:mm n")).toThrow(RangeError);
});
