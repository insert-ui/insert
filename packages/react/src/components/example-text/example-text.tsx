import type { JSX } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export type ExampleTextProps = Omit<BoxProps<"kbd">, "as">;

const Sample = /* @__PURE__ */ styled(Box<"samp">, {
  base: {
    '&:has(> kbd[hidden]:not([hidden="until-found" i]))': { display: "none" },
    display: "inline-block",
  },
});

const Input = /* @__PURE__ */ styled(Box<"kbd">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    backgroundColor: { base: "colorBackground" },
    borderRadius: { base: "borderRadius20" },
    display: { base: "inline-block" },
    fontFamily: { base: "fontFamilyText" },
    fontSize: { base: "fontSize30" },
    fontWeight: { base: "fontWeightMedium" },
    lineHeight: { base: "lineHeight40" },
    paddingX: { base: "space30" },
  },
});

export function ExampleText(props: ExampleTextProps): JSX.Element {
  return (
    <Sample as="samp">
      <Input {...props} as="kbd" />
    </Sample>
  );
}
