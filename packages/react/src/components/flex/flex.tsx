import type { CSSProperties, JSX } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import type { Target } from "../../styling/primitive.ts";
import { Box, type BoxProps } from "../box/index.ts";

type Breakpoints<T> = readonly [base: T, sm?: T | null, md?: T | null, lg?: T | null];

type Responsive<T> = T | Breakpoints<T>;

const horizontal = {
  around: "space-around",
  between: "space-between",
  center: "center",
  left: "flex-start",
  right: "flex-end",
} as const;

const verticalAlign = {
  bottom: "flex-end",
  center: "center",
  stretch: "stretch",
  top: "flex-start",
} as const;

type LayoutProps = {
  basis?: Responsive<string | number>;
  grow?: Responsive<boolean | number>;
  hAlignContent?: Responsive<keyof typeof horizontal>;
  shrink?: Responsive<boolean | number>;
  vAlignContent?: Responsive<keyof typeof verticalAlign>;
  vertical?: Responsive<boolean>;
  wrap?: Responsive<boolean>;
};

type RootProps<P> = P extends object
  ? Omit<P, keyof LayoutProps> extends P
    ? Omit<P, keyof LayoutProps>
    : never
  : never;

export type FlexProps<C extends Target = "div"> = LayoutProps &
  ([C] extends [Exclude<Target, string>] ? RootProps<BoxProps<C>> & { as: C } : BoxProps<C>);

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found"])': { display: "none" },
    alignItems: { base: "flex-start" },
    display: { base: "flex" },
    justifyContent: { base: "flex-start" },
    minWidth: { base: "size0" },
  },
  variants: {
    alignItems_base: { true: { alignItems: { base: "var(--insert-alignItems-base)" } } },
    alignItems_lg: { true: { alignItems: { lg: "var(--insert-alignItems-lg)" } } },
    alignItems_md: { true: { alignItems: { md: "var(--insert-alignItems-md)" } } },
    alignItems_sm: { true: { alignItems: { sm: "var(--insert-alignItems-sm)" } } },
    flexBasis_base: { true: { flexBasis: { base: "var(--insert-flexBasis-base)" } } },
    flexBasis_lg: { true: { flexBasis: { lg: "var(--insert-flexBasis-lg)" } } },
    flexBasis_md: { true: { flexBasis: { md: "var(--insert-flexBasis-md)" } } },
    flexBasis_sm: { true: { flexBasis: { sm: "var(--insert-flexBasis-sm)" } } },
    flexDirection_base: { true: { flexDirection: { base: "var(--insert-flexDirection-base)" } } },
    flexDirection_lg: { true: { flexDirection: { lg: "var(--insert-flexDirection-lg)" } } },
    flexDirection_md: { true: { flexDirection: { md: "var(--insert-flexDirection-md)" } } },
    flexDirection_sm: { true: { flexDirection: { sm: "var(--insert-flexDirection-sm)" } } },
    flexGrow_base: { true: { flexGrow: { base: "var(--insert-flexGrow-base)" } } },
    flexGrow_lg: { true: { flexGrow: { lg: "var(--insert-flexGrow-lg)" } } },
    flexGrow_md: { true: { flexGrow: { md: "var(--insert-flexGrow-md)" } } },
    flexGrow_sm: { true: { flexGrow: { sm: "var(--insert-flexGrow-sm)" } } },
    flexShrink_base: { true: { flexShrink: { base: "var(--insert-flexShrink-base)" } } },
    flexShrink_lg: { true: { flexShrink: { lg: "var(--insert-flexShrink-lg)" } } },
    flexShrink_md: { true: { flexShrink: { md: "var(--insert-flexShrink-md)" } } },
    flexShrink_sm: { true: { flexShrink: { sm: "var(--insert-flexShrink-sm)" } } },
    flexWrap_base: { true: { flexWrap: { base: "var(--insert-flexWrap-base)" } } },
    flexWrap_lg: { true: { flexWrap: { lg: "var(--insert-flexWrap-lg)" } } },
    flexWrap_md: { true: { flexWrap: { md: "var(--insert-flexWrap-md)" } } },
    flexWrap_sm: { true: { flexWrap: { sm: "var(--insert-flexWrap-sm)" } } },
    justifyContent_base: {
      true: { justifyContent: { base: "var(--insert-justifyContent-base)" } },
    },
    justifyContent_lg: { true: { justifyContent: { lg: "var(--insert-justifyContent-lg)" } } },
    justifyContent_md: { true: { justifyContent: { md: "var(--insert-justifyContent-md)" } } },
    justifyContent_sm: { true: { justifyContent: { sm: "var(--insert-justifyContent-sm)" } } },
  },
});

const Root = /* @__PURE__ */ styled(Box<"div">, styles);

function hasBreakpoints<T>(value: Responsive<T>): value is Breakpoints<T> {
  return Array.isArray(value);
}

function at<T extends string | boolean | number>(value: Responsive<T>, index: number): T {
  if (!hasBreakpoints(value)) {
    return value;
  }

  while (index > 0 && value[index] == null) {
    index--;
  }

  return value[index] ?? value[0];
}

function sizing(value: string | number) {
  return /^\d+(?:\.\d+)?$/.test(String(value)) ? `${value}px` : value;
}

export function Flex<C extends Target = "div">(props: FlexProps<C>): JSX.Element;
export function Flex({
  basis = "auto",
  grow = false,
  hAlignContent = "left",
  shrink,
  style,
  vAlignContent = "top",
  vertical = false,
  wrap = false,
  ...props
}: LayoutProps & { style?: CSSProperties }): JSX.Element {
  const variants: Record<string, boolean> = {};
  const variables: Record<string, string | number> = {};

  const previous = new Map(
    Object.entries({
      alignItems: "flex-start",
      flexBasis: "auto",
      flexDirection: "row",
      flexGrow: 0,
      flexShrink: 1,
      flexWrap: "nowrap",
      justifyContent: "flex-start",
    }),
  );

  for (const [index, breakpoint] of ["base", "sm", "md", "lg"].entries()) {
    const column = at(vertical, index);
    const alignment = at(hAlignContent, index);

    const x =
      column && (alignment === "around" || alignment === "between")
        ? "flex-start"
        : horizontal[alignment];

    const y = verticalAlign[at(vAlignContent, index)];
    const size = sizing(at(basis, index));

    const values = {
      alignItems: [column ? x : y, column ? hAlignContent : vAlignContent],
      flexBasis: [size, basis],
      flexDirection: [column ? "column" : "row", vertical],
      flexGrow: [Number(at(grow, index)), grow],
      flexShrink: [Number(shrink === undefined ? size === "auto" : at(shrink, index)), shrink],
      flexWrap: [at(wrap, index) ? "wrap" : "nowrap", wrap],
      justifyContent: [column ? y : x, column ? vAlignContent : hAlignContent],
    } as const;

    for (const [property, [value, source]] of Object.entries(values)) {
      const explicit = Array.isArray(source) && source[index] != null;

      if (explicit || previous.get(property) !== value) {
        variables[`--insert-${property}-${breakpoint}`] = value;
        variants[`${property}_${breakpoint}`] = true;
        previous.set(property, value);
      }
    }
  }

  return <Root {...variants} {...props} style={{ ...variables, ...style }} />;
}
