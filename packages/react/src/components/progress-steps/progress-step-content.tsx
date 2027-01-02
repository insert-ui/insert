import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type ProgressStepContentProps = Omit<BoxProps, "as"> & { element?: string };

const Content = /* @__PURE__ */ styled(Box<"div">, {
  base: { '&[hidden]:not([hidden="until-found" i])': { display: "none" } },
});

export function ProgressStepContent({
  element = "PROGRESS_STEP_CONTENT",
  ...props
}: ProgressStepContentProps): JSX.Element {
  return <Content color="colorText" data-paste-element={element} paddingY="space40" {...props} />;
}
