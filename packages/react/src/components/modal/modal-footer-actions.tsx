import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type ModalFooterActionsProps = Omit<BoxProps, "as" | "justify"> & {
  justify?: "start" | "end";
};

const Actions = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: "center",
    display: "flex",
    flexGrow: 1,
    flexWrap: "wrap",
    gap: "space50",
  },
});

export function ModalFooterActions({
  justify = "end",
  ...props
}: ModalFooterActionsProps): JSX.Element {
  return <Actions justifyContent={justify === "start" ? "flex-start" : "flex-end"} {...props} />;
}
