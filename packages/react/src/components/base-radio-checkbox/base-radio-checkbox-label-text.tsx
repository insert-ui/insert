import type { ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Text, type TextProps } from "../text/index.ts";

export type BaseRadioCheckboxLabelTextProps = Omit<TextProps<"span">, "as"> & {
  children: NonNullable<ReactNode>;
  element?: string;
};

const Caption = /* @__PURE__ */ styled(Text<"span">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    color: { base: "inherit" },
    marginInlineStart: { base: "space20" },
  },
});

export function BaseRadioCheckboxLabelText({
  element = "BASE_RADIO_CHECKBOX_LABEL_TEXT",
  ...props
}: BaseRadioCheckboxLabelTextProps) {
  return <Caption as="span" {...props} data-paste-element={element} />;
}
