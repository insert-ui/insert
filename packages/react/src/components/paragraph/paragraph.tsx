import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Text, type TextProps } from "../text/index.ts";

export type ParagraphProps = Omit<TextProps<"p">, "as">;

const ParagraphRoot = /* @__PURE__ */ styled(Text<"p">, {
  base: {
    fontWeight: { base: "fontWeightNormal" },
    lineHeight: { base: "lineHeight40" },
    marginBottom: { base: "space70" },
  },
});

export function Paragraph(props: ParagraphProps): JSX.Element {
  return <ParagraphRoot {...props} as="p" />;
}
