"use client";

import { type JSX, type ReactNode, useContext } from "react";
import { css, cx } from "../../../styled-system/css/index.js";
import { Heading, type HeadingProps } from "../heading/index.ts";
import type { TextProps } from "../text/index.ts";
import { DisplayVariant } from "./ordered-display-list.tsx";

export type OrderedDisplayListHeadingProps = TextProps<HeadingProps["as"]> & {
  children: ReactNode;
};

const hidden = /* @__PURE__ */ css({
  '&[hidden]:not([hidden="until-found" i])': { display: "none" },
});

export function OrderedDisplayListHeading(props: OrderedDisplayListHeadingProps): JSX.Element;
export function OrderedDisplayListHeading({
  className,
  marginBottom,
  mb,
  ...props
}: Pick<TextProps, "className" | "marginBottom" | "mb">): JSX.Element {
  const variant = useContext(DisplayVariant);

  // SAFETY: Panda widens the result. Both inputs use only Insert spacing tokens.
  const spacing = css.raw(
    { marginBottom: { base: "space0" } },
    { marginBottom: marginBottom ?? mb },
  ).marginBottom as TextProps["marginBottom"];

  return (
    <Heading
      as="div"
      {...props}
      className={cx(hidden, className)}
      marginBottom={spacing}
      variant={variant}
    />
  );
}
