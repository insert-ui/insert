import type { BoxProps } from "../components/box/index.ts";

const breakpoints = ["base", "sm", "md", "lg"] as const;

function isString(value: BoxProps["display"] | string): value is string {
  return typeof value === "string";
}

// Panda sorts display values by name when two keys produce the same media query.
function sameRange(first: BoxProps["display"], second: BoxProps["display"]) {
  return isString(first) && isString(second) && first > second ? first : (second ?? first);
}

export function visibleAt(props: Pick<BoxProps, "display" | "style">): string | undefined {
  const display = props.style?.display || props.display;

  if (!display || isString(display)) {
    return display === "none" ? undefined : "base sm md lg";
  }

  const rules = Array.isArray(display) ? {} : display;

  const [base, sm, md, lg] = Array.isArray(display)
    ? display
    : [rules.base, rules.sm, rules.md, rules.lg];

  const belowLg = rules.lgDown ?? base;
  const belowMd = rules.mdDown ?? belowLg;

  const ranges = [
    rules.smDown ?? belowMd,
    rules.smToLg ?? sameRange(rules.smOnly, rules.smToMd) ?? sm ?? belowMd,
    sameRange(rules.mdOnly, rules.mdToLg) ?? md ?? rules.smToLg ?? sm ?? belowLg,
    sameRange(rules.lgOnly, lg ?? undefined) ?? md ?? sm ?? base,
  ];

  return breakpoints.filter((_, index) => ranges[index] !== "none").join(" ");
}
