import type { ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { HelpText } from "../help-text/index.ts";

export type BaseRadioCheckboxHelpTextProps = Omit<BoxProps<"span">, "as"> & {
  children: NonNullable<ReactNode>;
  element?: string;
  helpTextId: string;
};

const Wrapper = /* @__PURE__ */ styled(Box<"span">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: { base: "block" },
    marginInlineStart: { base: "space70" },
  },
});

export function BaseRadioCheckboxHelpText({
  children,
  element = "BASE_RADIO_CHECKBOX_HELP_TEXT_WRAPPER",
  helpTextId,
  ...props
}: BaseRadioCheckboxHelpTextProps) {
  return (
    <Wrapper as="span" {...props} data-paste-element={element}>
      <HelpText id={helpTextId} marginTop="space0">
        {children}
      </HelpText>
    </Wrapper>
  );
}
