import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Heading, type HeadingVariants } from "../heading/index.ts";

export type FormSectionHeadingProps = Omit<BoxProps<"legend">, "as" | "children"> & {
  children: ReactNode;
  variant?: HeadingVariants;
};

const Root = /* @__PURE__ */ styled(Box<"legend">, { base: { padding: { base: "space0" } } });

export function FormSectionHeading({
  children,
  variant = "heading40",
  ...props
}: FormSectionHeadingProps): JSX.Element {
  return (
    <Root {...props} as="legend">
      <Heading as="span" variant={variant}>
        {children}
      </Heading>
    </Root>
  );
}
