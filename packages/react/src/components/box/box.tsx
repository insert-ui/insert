import { styled } from "../../../styled-system/jsx/index.js";
import { namedPrimitive, type PrimitiveProps, type Target } from "../../styling/primitive.ts";

export type BoxProps<C extends Target = "div"> = PrimitiveProps<C>;

export const Box = /* @__PURE__ */ namedPrimitive(
  "Box",
  /* @__PURE__ */ styled("div", {
    base: { boxSizing: "border-box" },
  }),
);
