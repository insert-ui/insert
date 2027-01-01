import { expect, test } from "bun:test";
import { isExternalUrl, secureExternalLink } from "./external-link.ts";

test("HTTP and HTTPS links open a separate page without an opener or referrer", () => {
  for (const href of ["http://example.com", "https://example.com/path?q=one"]) {
    expect(isExternalUrl(href)).toBe(true);
    expect(secureExternalLink(href)).toEqual({ rel: "noreferrer noopener", target: "_blank" });
  }
});

test("other addresses keep the browser defaults", () => {
  for (const href of [
    "/app",
    "#section",
    "//example.com",
    "mailto:team@example.com",
    "https://a b",
  ]) {
    expect(isExternalUrl(href)).toBe(false);
    expect(secureExternalLink(href)).toBeUndefined();
  }
});
