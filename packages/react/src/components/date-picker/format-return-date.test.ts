import { expect, test } from "bun:test";
import { formatReturnDate } from "./format-return-date.ts";

test("formats the selected calendar day with date-fns tokens", () => {
  const date = "2021-02-14";
  expect(formatReturnDate(date, "MMMM do yy")).toBe("February 14th 21");
  expect(formatReturnDate(date, "MMM DDD yyyy")).toBe("Feb 045 2021");
  expect(formatReturnDate(date, "MM dd yyyy")).toBe("02 14 2021");
  expect(formatReturnDate(date, "EEEEEE MMMMM dd yy")).toBe("Su F 14 21");
  expect(formatReturnDate(date, "E..EEE M Do yo")).toBe("Sun..Sun 2 45th 2021st");
  expect(formatReturnDate(date, "Mo d Yo")).toBe("2nd 14 2021st");
  expect(formatReturnDate("2020-01-01", "MM/dd/yyyy")).toBe("01/01/2020");
});

test("rejects values outside the date input format", () => {
  for (const value of ["", "2022-03-01T03:35Z", "2022-13-01", "2022-01-32"]) {
    expect(() => formatReturnDate(value, "yyyy")).toThrow("YYYY-MM-DD");
  }
});

test("rejects impossible calendar dates instead of rolling into another month", () => {
  for (const date of ["2021-02-30", "2021-02-29", "1900-02-29", "2024-04-31", "0000-01-01"]) {
    expect(() => formatReturnDate(date, "MM/dd/yyyy")).toThrow(
      "Enter a date in YYYY-MM-DD format.",
    );
  }
});

test("keeps leap days and early years on the selected local date", () => {
  expect(formatReturnDate("2000-02-29", "MM/dd/yyyy")).toBe("02/29/2000");
  expect(formatReturnDate("2024-02-29", "MM/dd/yyyy")).toBe("02/29/2024");
  expect(formatReturnDate("0099-01-01", "MM/dd/yyyy")).toBe("01/01/0099");
});
