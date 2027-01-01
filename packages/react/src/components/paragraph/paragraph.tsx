import type { JSX } from "react";
import { Text, type TextProps } from "../text/index.ts";

export type ParagraphProps = Omit<TextProps<"p">, "as">;

export function Paragraph(props: ParagraphProps): JSX.Element {
  return (
    <Text
      fontWeight="fontWeightNormal"
      lineHeight="lineHeight40"
      marginBottom="space70"
      {...props}
      as="p"
    />
  );
}
