import type { JSX } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type Orientation = "horizontal" | "vertical";

export type ProgressStepsProps = Omit<BoxProps, "as" | "role"> & {
  element?: string;
  orientation?: Orientation;
};

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    "& > [role=listitem]": { maxWidth: "[100%]" },
    '& > [role=listitem] > [hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: { base: "flex-start" },
    display: { base: "flex" },
  },
  variants: {
    orientation: {
      horizontal: {
        "& > [role=listitem]:not([hidden]):has(~ [role=listitem]:not([hidden]))": {
          _after: {
            borderBottomColor: "colorBorderWeaker",
            borderBottomStyle: "solid",
            borderBottomWidth: "borderWidth20",
            borderRadius: "borderRadius20",
            content: '""',
            flexGrow: 1,
            marginTop: "[0.625rem]",
            minWidth: "sizeBase40",
          },
          alignItems: "flex-start",
          columnGap: "space30",
          display: "flex",
          flexGrow: 1,
        },
        flexWrap: { base: "wrap" },
        gap: { base: "space30" },
      },
      vertical: {
        "& > [role=listitem]:not([hidden]):has(~ [role=listitem]:not([hidden])) > * > :first-child::after":
          {
            borderInlineStartColor: "colorBorderWeaker",
            borderInlineStartStyle: "solid",
            borderInlineStartWidth: "borderWidth20",
            content: '""',
            flexGrow: 1,
            marginY: "space30",
            minHeight: "sizeBase80",
          },
        flexDirection: { base: "column" },
      },
    },
  },
});

const List = /* @__PURE__ */ styled(Box<"div">, styles);

export function ProgressSteps({
  element = "PROGRESS_STEPS",
  orientation = "horizontal",
  ...props
}: ProgressStepsProps): JSX.Element {
  return <List {...props} data-paste-element={element} orientation={orientation} role="list" />;
}
