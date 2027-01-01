"use client";

import { createContext, type JSX, useContext } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type ProgressBarFillProps = Omit<
  BoxProps,
  "as" | "children" | "dangerouslySetInnerHTML" | "width" | "w"
>;

export const FillContext = createContext<{
  disabled?: boolean;
  element: string;
  hasError?: boolean;
  percent: number;
}>({ element: "PROGRESS_BAR", percent: 0 });

const Fill = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    "@media (prefers-reduced-motion: reduce)": { transition: "none" },
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    borderRadius: { base: "borderRadius30" },
    height: { base: "[100%]" },
    position: { base: "absolute" },
    transition: "width 300ms ease-out",
  },
});

export function ProgressBarFill({ style, ...props }: ProgressBarFillProps): JSX.Element {
  const { disabled, element, hasError, percent } = useContext(FillContext);

  return (
    <Fill
      backgroundColor={
        hasError
          ? "colorBackgroundError"
          : disabled
            ? "colorBackgroundStronger"
            : "colorBackgroundPrimary"
      }
      data-paste-element={element + "_FILL"}
      {...props}
      style={{ ...style, width: `${percent}%` }}
    />
  );
}
