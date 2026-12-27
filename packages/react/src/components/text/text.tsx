import { styled } from "../../../styled-system/jsx/index.js";
import { namedPrimitive, type PrimitiveProps, type Target } from "../../styling/primitive.ts";

export type TextProps<C extends Target = "div"> = PrimitiveProps<C>;

export const Text = /* @__PURE__ */ namedPrimitive(
  "Text",
  /* @__PURE__ */ styled("div", {
    base: {
      color: "colorText",
      fontSize: "fontSize30",
      lineHeight: "lineHeight30",
      margin: "space0",
      padding: "space0",
    },
  }),
);
