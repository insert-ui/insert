import type { ComponentPropsWithRef, ElementType, JSX } from "react";
import { styled } from "../styled-system/jsx/index.js";
import type {
  PatchedHTMLProps,
  SystemStyleObject,
  ConditionalValue,
  NestedStyles,
} from "../styled-system/types/system.d.ts";

import type { categories } from "./styling/contract.ts";
import type { SpacingToken, Theme } from "./tokens/types.ts";

type TokenFor<K extends keyof typeof categories> = K extends
  | `padding${string}`
  | "gap"
  | `${string}Gap`
  ? Exclude<SpacingToken, `spaceNegative${string}`>
  : keyof Theme[(typeof categories)[K]];

export type StyleProps = {
  [K in keyof SystemStyleObject as Exclude<K, "baseInsertSize">]?: K extends keyof typeof categories
    ? ConditionalValue<TokenFor<K>>
    : K extends keyof NestedStyles
      ? StyleProps
      : SystemStyleObject[K];
};

type Target =
  | (keyof HTMLElementTagNameMap & keyof JSX.IntrinsicElements)
  | Exclude<ElementType, string>;

type Conflicts<P> = Pick<
  P,
  Extract<keyof P, keyof StyleProps | keyof PatchedHTMLProps | "as" | "css" | "unstyled">
>;

// Panda consumes style props. A component that needs one of these names requires an adapter.
type Props<P> = P extends object
  ? Partial<Conflicts<P>> extends Conflicts<P>
    ? Omit<P, keyof Conflicts<P>>
    : never
  : never;

type StyledProps = StyleProps &
  PatchedHTMLProps & {
    className?: string;
    css?: StyleProps | Array<StyleProps>;
    unstyled?: never;
  };

// Keep each target with its own attributes and ref when C is a union.
export type BoxProps<C extends Target = "div"> = C extends Target
  ? StyledProps & Props<ComponentPropsWithRef<C>> & (C extends "div" ? { as?: C } : { as: C })
  : never;

export type TextProps<C extends Target = "div"> = BoxProps<C>;

type Primitive = <C extends Target = "div">(props: BoxProps<C>) => JSX.Element;

function namedPrimitive(
  name: string,
  component: (props: { as?: Target }) => JSX.Element,
): Primitive {
  return Object.assign(component, { displayName: name });
}

export const Box = /* @__PURE__ */ namedPrimitive(
  "Box",
  /* @__PURE__ */ styled("div", {
    base: { boxSizing: "border-box" },
  }),
);

export const Text = /* @__PURE__ */ namedPrimitive(
  "Text",
  /* @__PURE__ */ styled("div", {
    base: {
      color: "colorText",
      fontSize: "fontSize30",
      lineHeight: "lineHeight30",
      margin: "space0",
      padding: "space0",
    },
  }),
);
