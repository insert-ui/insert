import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";

export interface HiddenRadioState {
  checked?: boolean;
  defaultChecked?: boolean;
  disabled: boolean;
  hasError: boolean;
  name: string;
}

export type HiddenRadioProps = Omit<BoxProps<"input">, "as" | "children" | "type" | "value"> & {
  value?: string;
};

const Input = /* @__PURE__ */ styled(Box<"input">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    clipPath: "inset(50%)",
    margin: "space0",
    position: "absolute",
    size: "[1px]",
  },
});

export function HiddenRadio(props: HiddenRadioProps) {
  return <Input {...props} as="input" type="radio" />;
}
