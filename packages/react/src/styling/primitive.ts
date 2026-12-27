import type { ComponentPropsWithRef, ElementType, JSX } from "react";
import type { PatchedHTMLProps } from "../../styled-system/types/system.d.ts";
import type { StyleProps } from "./style-props.ts";

export type Target =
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
export type PrimitiveProps<C extends Target = "div"> = C extends Target
  ? StyledProps & Props<ComponentPropsWithRef<C>> & (C extends "div" ? { as?: C } : { as: C })
  : never;

type Primitive = <C extends Target = "div">(props: PrimitiveProps<C>) => JSX.Element;

export function namedPrimitive(
  name: string,
  component: (props: { as?: Target }) => JSX.Element,
): Primitive {
  return Object.assign(component, { displayName: name });
}
