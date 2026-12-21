// oxlint-disable-next-line typescript/triple-slash-reference -- Include the plugin module declaration in local consumer projects.
/// <reference path="./styles.d.ts" />
import type { CSSProperties } from "react";
import { classes, cssKeys, tokens } from "insert-styles";
import { categories, expand, type StyleProps } from "./contract.ts";
import { mergeStyles } from "./merge.ts";

const points = ["", "sm", "md", "lg"];

export function styledProps(
  defaults: StyleProps,
  props: StyleProps & { className?: string; style?: CSSProperties },
) {
  const names: Array<string> = [];
  const variables: Record<string, string | number> = {};
  const attributes = { ...props };
  const own: StyleProps = {};

  for (const [key, value] of Object.entries(props)) {
    if (
      cssKeys.has(key) ||
      Object.hasOwn(expand, key) ||
      key.startsWith("_") ||
      key.startsWith("--")
    ) {
      Object.assign(own, { [key]: value });
      Reflect.deleteProperty(attributes, key);
    }
  }

  function bind(styles: StyleProps, state: string) {
    for (const [key, value] of Object.entries(styles)) {
      if (key.startsWith("_")) {
        if (value) {
          // SAFETY: Only state props accept style objects.
          bind(value as StyleProps, state ? state + "/" + key : key);
        }

        continue;
      }

      const values = Array.isArray(value) ? value : [value];

      for (const [index, item] of values.entries()) {
        if (item == null) {
          continue;
        }

        const binding = classes[state + points[index] + ":" + key];

        if (!binding) {
          throw new Error(
            `Insert cannot resolve ${state} ${key} at breakpoint ${index}. Include the literal property and state in the plugin sources. Use at most four values.`,
          );
        }

        const [name, variable] = binding;
        names.push(name);

        if (Object.hasOwn(categories, key)) {
          if (process.env.NODE_ENV !== "production" && tokens) {
            // SAFETY: The category map owns this key.
            const group = categories[key as keyof typeof categories];

            if (!tokens[group]?.includes(item)) {
              throw new Error(`Insert expected a ${group} token for ${key}, received ${item}`);
            }
          }

          variables[variable] = `var(--insert-${item})`;
        } else {
          variables[variable] = item;
        }
      }
    }
  }

  bind(mergeStyles(defaults, own), "");

  if (props.className) {
    names.push(String(props.className));
  }

  return {
    ...attributes,
    className: names.join(" "),
    style: { ...variables, ...props.style },
  };
}
