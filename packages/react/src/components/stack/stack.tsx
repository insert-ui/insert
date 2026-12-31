import type { JSX } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import type { Target } from "../../styling/primitive.ts";
import { Box, type BoxProps } from "../box/index.ts";

type Direction = "horizontal" | "vertical";

export type StackOrientation =
  | Direction
  | readonly [base: Direction, sm?: Direction | null, md?: Direction | null, lg?: Direction | null];

type LayoutProps = {
  gap: NonNullable<BoxProps["gap"]>;
  orientation: StackOrientation;
};

type RootProps<P> = P extends { orientation: unknown } ? never : Omit<P, "orientation">;

export type StackProps<C extends Target = "div"> = LayoutProps &
  ([C] extends [Exclude<Target, string>] ? RootProps<BoxProps<C>> & { as: C } : BoxProps<C>);

const stackStyles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found"])': { display: "none" },
    display: { base: "flex" },
  },
  variants: {
    orientationBase: {
      horizontal: {
        alignItems: { base: "center" },
        flexDirection: { base: "row" },
        flexWrap: { base: "wrap" },
      },
      vertical: {
        alignItems: { base: "stretch" },
        flexDirection: { base: "column" },
        flexWrap: { base: "nowrap" },
      },
    },
    orientationLg: {
      horizontal: {
        alignItems: { lg: "center" },
        flexDirection: { lg: "row" },
        flexWrap: { lg: "wrap" },
      },
      vertical: {
        alignItems: { lg: "stretch" },
        flexDirection: { lg: "column" },
        flexWrap: { lg: "nowrap" },
      },
    },
    orientationMd: {
      horizontal: {
        alignItems: { md: "center" },
        flexDirection: { md: "row" },
        flexWrap: { md: "wrap" },
      },
      vertical: {
        alignItems: { md: "stretch" },
        flexDirection: { md: "column" },
        flexWrap: { md: "nowrap" },
      },
    },
    orientationSm: {
      horizontal: {
        alignItems: { sm: "center" },
        flexDirection: { sm: "row" },
        flexWrap: { sm: "wrap" },
      },
      vertical: {
        alignItems: { sm: "stretch" },
        flexDirection: { sm: "column" },
        flexWrap: { sm: "nowrap" },
      },
    },
  },
});

const StackRoot = /* @__PURE__ */ styled(Box<"div">, stackStyles);

export function Stack<C extends Target = "div">(props: StackProps<C>): JSX.Element;
export function Stack({ orientation, ...props }: LayoutProps): JSX.Element {
  const [base, sm, md, lg] =
    orientation === "horizontal" || orientation === "vertical" ? [orientation] : orientation;

  return (
    <StackRoot
      {...props}
      orientationBase={base}
      orientationLg={lg ?? undefined}
      orientationMd={md ?? undefined}
      orientationSm={sm ?? undefined}
    />
  );
}
