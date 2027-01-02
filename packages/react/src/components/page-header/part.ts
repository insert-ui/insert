import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type PartProps = Omit<BoxProps, "as"> & { element?: string };

export const Part = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    minWidth: { base: "sizeBase0" },
    overflowWrap: { base: "anywhere" },
  },
});
