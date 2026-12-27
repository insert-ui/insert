import type { Theme, ThemeOverrides } from "./types.ts";

function isCategory(base: Theme, name: string): name is keyof Theme {
  return Object.hasOwn(base, name);
}

function isCSSString(value: unknown): value is string {
  return typeof value === "string";
}

function isCSSOverrides(value: unknown): value is Readonly<Record<string, string>> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.values(value).every(isCSSString)
  );
}

/** Override named semantic values independently. CSS syntax is the caller's responsibility. */
export function createTheme(base: Theme, overrides: ThemeOverrides): Theme {
  const theme = { ...base };

  for (const [group, values] of Object.entries(overrides)) {
    if (!isCategory(base, group)) {
      throw new Error(`Unknown token category: ${group}`);
    }

    if (!isCSSOverrides(values)) {
      throw new Error(`Expected CSS string overrides for ${group}`);
    }

    const defaults = base[group];

    for (const name of Object.keys(values)) {
      if (!Object.hasOwn(defaults, name)) {
        throw new Error(`Unknown token: ${group}.${name}`);
      }
    }

    Object.assign(theme, { [group]: Object.freeze({ ...defaults, ...values }) });
  }

  return Object.freeze(theme);
}
