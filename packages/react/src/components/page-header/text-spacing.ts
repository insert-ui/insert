import { css } from "../../../styled-system/css/index.js";
import type { StyleProps } from "../../styling/style-props.ts";

type TextSpacing = Pick<StyleProps, "marginBottom" | "marginTop" | "maxWidth">;

export function textSpacing(overrides: TextSpacing, top?: "space40" | "space70"): TextSpacing {
  // SAFETY: Panda widens the result. Both inputs use only Insert tokens.
  return css.raw(
    { marginBottom: { base: "space0" }, maxWidth: { base: "size70" } },
    top === "space40" && { marginTop: { base: "space40" } },
    top === "space70" && { marginTop: { base: "space70" } },
    overrides,
  ) as TextSpacing;
}
