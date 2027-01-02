"use client";

import { type JSX, type ReactNode, useContext } from "react";
import { mergeProps } from "react-aria/mergeProps";
import { useFocusRing } from "react-aria/useFocusRing";
import { useHover } from "react-aria/useHover";
import { splitCssProps, styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { visibleAt } from "../../styling/visible-at.ts";
import { RadioButtonContext } from "./radio-button-group.tsx";
import { radioButtonStyles } from "./radio-button.styles.ts";

export type RadioButtonProps = Omit<BoxProps<"input">, "as" | "children" | "type" | "value"> & {
  children: NonNullable<ReactNode>;
  element?: string;
  hasError?: boolean;
  value?: string;
} & ({ checked?: boolean; defaultChecked?: never } | { checked?: never; defaultChecked?: boolean });

const Input = /* @__PURE__ */ styled(Box<"input">, {
  base: { clipPath: "inset(50%)", margin: "space0", position: "absolute", size: "[1px]" },
});

const Choice = /* @__PURE__ */ styled(Box<"label">, radioButtonStyles);

export function RadioButton({
  checked,
  children,
  className,
  defaultChecked,
  disabled,
  element = "RADIO_BUTTON",
  hasError,
  hidden,
  name,
  onChange,
  required,
  style,
  value,
  ...props
}: RadioButtonProps): JSX.Element {
  const group = useContext(RadioButtonContext);
  const isDisabled = group?.disabled || disabled;
  const invalid = hasError ?? group?.hasError;
  const selected = group?.value === undefined ? checked : group.value === (value ?? "on");
  const { focusProps, isFocusVisible } = useFocusRing();
  const { hoverProps, isHovered } = useHover({ isDisabled });
  const [styles, attributes] = splitCssProps(props);

  return (
    <Choice
      {...styles}
      {...hoverProps}
      as="label"
      className={className}
      data-focus-visible={isFocusVisible || undefined}
      data-hovered={isHovered || undefined}
      data-insert-button={hidden ? undefined : visibleAt({ display: props.display, style })}
      data-insert-input-state=""
      data-paste-element={element}
      data-rac=""
      hidden={hidden}
      style={style}
      tone={isDisabled ? "disabled" : invalid ? "error" : "default"}
    >
      <Input
        aria-invalid={invalid}
        {...mergeProps(attributes, focusProps)}
        as="input"
        checked={selected}
        defaultChecked={selected === undefined ? defaultChecked : undefined}
        disabled={isDisabled}
        name={name ?? group?.name}
        onChange={onChange ?? ((event) => group?.onChange?.(event.currentTarget.value))}
        required={group?.required || required}
        type="radio"
        value={value}
      />
      {children}
    </Choice>
  );
}
