import {
  createElement,
  type ComponentPropsWithRef,
  type CSSProperties,
  type ElementType,
  type JSX,
} from "react";
import type { StyleProps } from "./styling/contract.ts";
import { styledProps } from "./styling/props.ts";

export { mergeStyles } from "./styling/merge.ts";

export type { StyleProps } from "./styling/contract.ts";

type Target =
  | (keyof HTMLElementTagNameMap & keyof JSX.IntrinsicElements)
  | Exclude<ElementType, string>;

type Native<C extends Target> = ComponentPropsWithRef<NoInfer<C>>;

type Collisions<C extends Target> = Pick<
  Native<C>,
  Extract<keyof Native<C>, keyof StyleProps | "as">
>;

type Forwarded<C extends Target> =
  Partial<Collisions<C>> extends Collisions<C>
    ? { nativeProps?: Collisions<C> }
    : { nativeProps: Collisions<C> };

export type BoxProps<C extends Target = "div"> = StyleProps & {
  as?: C;
  className?: string;
  style?: CSSProperties;
} & Forwarded<C> &
  Omit<Native<C>, keyof StyleProps | "as" | "className" | "style">;

export type TextProps<C extends Target = "div"> = BoxProps<C>;

function render(
  {
    as: Component = "div",
    nativeProps,
    ...props
  }: StyleProps & {
    as?: ElementType;
    className?: string;
    nativeProps?: object;
    style?: CSSProperties;
  },
  defaults: StyleProps,
) {
  return createElement(Component, {
    ...nativeProps,
    ...styledProps(defaults, props),
  });
}

export function Box<C extends Target = "div">(props: BoxProps<C>) {
  return render(props, { boxSizing: "border-box" });
}

export function Text<C extends Target = "div">(props: TextProps<C>) {
  return render(props, {
    color: "colorText",
    fontSize: "fontSize30",
    lineHeight: "lineHeight30",
    margin: "space0",
    padding: "space0",
  });
}
