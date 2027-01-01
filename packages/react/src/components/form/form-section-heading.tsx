import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { headingStyles, type HeadingVariants } from "../heading/heading.tsx";
import { Text, type TextProps } from "../text/index.ts";

export type FormSectionHeadingProps = Omit<TextProps<"legend">, "as" | "children"> & {
  children: ReactNode;
  variant?: HeadingVariants;
};

const Legend = /* @__PURE__ */ styled(Text<"legend">, headingStyles);

export function FormSectionHeading({
  variant = "heading40",
  ...props
}: FormSectionHeadingProps): JSX.Element {
  return (
    <Legend
      {...{ '&[hidden]:not([hidden="until-found" i])': { display: "none" } }}
      {...props}
      as="legend"
      variant={variant}
    />
  );
}
