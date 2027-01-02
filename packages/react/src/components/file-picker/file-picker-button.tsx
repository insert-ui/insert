import type { JSX, ReactNode } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import type { ButtonProps } from "../button/index.ts";
import { buttonStyles } from "../button/button.styles.ts";

export type FilePickerButtonProps = Omit<BoxProps<"span">, "as" | "children" | "size"> & {
  children: ReactNode;
  element?: string;
  fullWidth?: boolean;
  variant?: ButtonProps["variant"];
};

const Action = /* @__PURE__ */ styled(Box<"span">, buttonStyles);

export function FilePickerButton({
  element = "FILEPICKER_BUTTON",
  variant = "primary",
  ...props
}: FilePickerButtonProps): JSX.Element {
  const disabled = props["aria-disabled"] === true || props["aria-disabled"] === "true";

  return (
    <Action
      {...{ '&[hidden]:not([hidden="until-found" i])': { display: "none" } }}
      as="span"
      data-paste-element={element}
      pointerEvents={disabled ? "none" : undefined}
      size="default"
      state={disabled ? "disabled" : "default"}
      variant={variant}
      whiteSpace="nowrap"
      {...props}
    />
  );
}
