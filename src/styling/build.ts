import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { parse } from "@babel/parser";
import { traverseFast } from "@babel/types";
import { resolveConfig } from "@pandacss/config";
import { Context, RuleProcessor } from "@pandacss/core";
import { lightTheme, darkTheme, type Theme } from "../tokens/index.ts";
import { expand, longhands } from "./contract.ts";
import { states } from "./states.ts";

// Panda's property inventory lags csstype. Use the same declarations as the public types.
const declarations = readFileSync(
  createRequire(import.meta.url).resolve("csstype/index.d.ts"),
  "utf8",
);

export const properties = new Set(
  [
    ...declarations
      .slice(0, declarations.indexOf("export interface StandardLonghandPropertiesHyphen"))
      .matchAll(/^ {2}(\w+)\?:/gm),
  ].map((match) => match[1]!),
);

export function collect(source: string, file: string) {
  const names = new Set<string>();

  const ast = parse(source, {
    plugins: file.endsWith(".ts") ? ["typescript"] : ["typescript", "jsx"],
    sourceFilename: file,
    sourceType: "unambiguous",
  });

  const parents: Array<{ end: number; key: string }> = [];
  traverseFast(ast, (node) => {
    while (parents.length && parents.at(-1)!.end <= node.start!) {
      parents.pop();
    }

    function add(key: string) {
      names.add(key);

      if (Object.hasOwn(states, key)) {
        parents.push({ end: node.end!, key });
        names.add(parents.map((parent) => parent.key).join("/"));
      }
    }

    if (node.type === "JSXAttribute" && node.name.type === "JSXIdentifier") {
      add(node.name.name);
    }

    if (node.type === "ObjectProperty" && node.key.type === "Identifier") {
      add(node.key.name);
    }

    if (node.type === "ObjectProperty" && node.key.type === "StringLiteral") {
      add(node.key.value);
    }
  });

  return names;
}

const breakpoints = { lg: "1232px", md: "1024px", sm: "400px" };

function variables(theme: Theme) {
  return Object.fromEntries(
    Object.values(theme).flatMap((group) =>
      Object.entries(group).map(([name, value]) => [`--insert-${name}`, value]),
    ),
  );
}

export async function compile(
  names: Set<string>,
  themes: Record<string, Theme> = {},
  production = false,
) {
  const conditions = Object.fromEntries(
    Object.entries(states).map(([name, selector]) => [name.slice(1), selector]),
  );

  const config = await resolveConfig(
    {
      config: {
        conditions,
        eject: true,
        hash: production,
        outdir: ".insert",
        preflight: false,
        theme: { breakpoints },
      },
      dependencies: [],
      path: "",
    },
    process.cwd(),
  );

  const panda = new RuleProcessor(new Context(config));

  const globalStyles = new Map([[":root", variables(lightTheme)]]);

  for (const [name, theme] of Object.entries({ dark: darkTheme, light: lightTheme, ...themes })) {
    if (!/^[\w-]+$/.test(name)) {
      throw new Error(`Invalid Insert theme name ${name}`);
    }

    globalStyles.set(`[data-insert-theme="${name}"]`, variables(theme));
  }

  panda.sheet.processGlobalCss(Object.fromEntries(globalStyles));

  const props = [
    ...new Set(
      [...names]
        .filter(
          (key) => properties.has(key) || Object.hasOwn(expand, key) || /^--[\w-]+$/.test(key),
        )
        .flatMap(longhands),
    ),
  ].sort();

  const slots = new Map<string, { slot: string; variable: string }>();

  // Compile every breakpoint for discovered keys so forwarded arrays need no evaluation.
  for (const state of [
    "",
    ...[...names]
      .filter((key) => key.split("/").every((part) => Object.hasOwn(states, part)))
      .sort(),
  ]) {
    for (const point of ["", ...Object.keys(breakpoints)]) {
      const styles = Object.fromEntries(
        props.map((prop) => {
          const variable = `--i-${slots.size.toString(36)}`;
          const value = `var(${variable})`;
          slots.set(value, { slot: state + point + ":" + prop, variable });

          return [prop, value];
        }),
      );

      const responsive = point ? { [point]: styles } : styles;

      const rule = state
        ? state.split("/").reduceRight<object>((inner, key) => ({ [key]: inner }), responsive)
        : responsive;

      // SAFETY: All leaves are CSS variable references for checked property names and conditions.
      panda.css(rule as Parameters<RuleProcessor["css"]>[0]);
    }
  }

  const classes: Record<string, [string, string]> = {};

  for (const rule of panda.decoder.classNames.values()) {
    const binding = "entry" in rule && slots.get(String(rule.entry.value));

    if (!binding) {
      throw new Error(`Unknown Panda class ${rule.className}`);
    }

    classes[binding.slot] = [rule.className.replaceAll("\\", ""), binding.variable];
  }

  for (const { slot } of slots.values()) {
    if (!classes[slot]) {
      throw new Error(`Panda did not compile ${slot}`);
    }
  }

  return { classes, css: panda.toCss() };
}
