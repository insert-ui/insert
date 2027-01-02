import { css } from "../../../styled-system/css/index.js";
import type { StyleProps } from "../../styling/style-props.ts";

type TextLayout = Pick<
  StyleProps,
  "alignSelf" | "gridArea" | "marginBottom" | "marginTop" | "maxWidth" | "overflowWrap"
>;

export function textLayout(
  part: "heading" | "paragraph" | "compactParagraph",
  overrides: TextLayout,
): TextLayout {
  // SAFETY: Panda widens the result. Both inputs use only Insert style values.
  return css.raw(
    {
      marginBottom: { base: "space0" },
      maxWidth: { base: "size70" },
      overflowWrap: { base: "anywhere" },
    },
    part === "heading" && { alignSelf: { base: "center" }, gridArea: { base: "heading" } },
    part === "paragraph" && { gridArea: { base: "paragraph" }, marginTop: { base: "space70" } },
    part === "compactParagraph" && {
      gridArea: { base: "paragraph" },
      marginTop: { base: "space40" },
    },
    overrides,
  ) as TextLayout;
}
