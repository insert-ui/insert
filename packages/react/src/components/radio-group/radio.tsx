"use client";

import { type ReactNode, useContext, useId } from "react";
import { mergeProps } from "react-aria/mergeProps";
import { useFocusRing } from "react-aria/useFocusRing";
import { useHover } from "react-aria/useHover";
import { splitCssProps, styled } from "../../../styled-system/jsx/index.js";
import {
  BaseRadioCheckboxControl,
  BaseRadioCheckboxLabel,
  BaseRadioCheckboxLabelText,
  BaseRadioCheckboxHelpText,
} from "../base-radio-checkbox/index.ts";
import { Box } from "../box/index.ts";
import { HiddenRadio, type HiddenRadioProps } from "./hidden-radio.tsx";
import { RadioContext } from "./radio-group.tsx";

export type RadioProps = HiddenRadioProps & {
  children: NonNullable<ReactNode>;
  element?: string;
  hasError?: boolean;
  helpText?: ReactNode;
} & ({ checked?: boolean; defaultChecked?: never } | { checked?: never; defaultChecked?: boolean });

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: { base: "flex-start" },
    display: { base: "inline-flex" },
    flexDirection: { base: "column" },
    position: { base: "relative" },
    verticalAlign: { base: "top" },
  },
});

const Dot = /* @__PURE__ */ styled(Box<"span">, {
  base: {
    "div:has(> input[type=radio]:checked) > label &": { visibility: "visible" },
    lineHeight: "lineHeight0",
    size: "sizeIcon10",
    visibility: "hidden",
  },
});

export function Radio({
  "aria-describedby": describedBy,
  checked,
  children,
  className,
  defaultChecked,
  disabled,
  element = "RADIO",
  hasError,
  helpText,
  hidden,
  id,
  name,
  onChange,
  required,
  style,
  value,
  ...props
}: RadioProps) {
  const group = useContext(RadioContext);
  const uid = useId();
  const inputId = id ?? uid;
  const helpId = helpText != null ? uid + "-help" : undefined;
  const isDisabled = group?.disabled || disabled;
  const invalid = hasError ?? group?.hasError;
  const { focusProps, isFocusVisible } = useFocusRing();
  const { hoverProps, isHovered } = useHover({ isDisabled });
  const [styles, attributes] = splitCssProps(props);
  const selected = group?.value === undefined ? checked : group.value === (value ?? "on");

  return (
    <Root
      {...styles}
      className={className}
      data-insert-input-state=""
      data-paste-element={element}
      hidden={hidden}
      style={style}
    >
      <HiddenRadio
        aria-invalid={invalid}
        {...mergeProps(attributes, focusProps)}
        aria-describedby={[describedBy, helpId].filter(Boolean).join(" ") || undefined}
        checked={selected}
        defaultChecked={selected === undefined ? defaultChecked : undefined}
        disabled={isDisabled}
        id={inputId}
        name={name ?? group?.name}
        onChange={onChange ?? ((event) => group?.onChange?.(event.currentTarget.value))}
        required={group?.required || required}
        value={value}
      />
      <BaseRadioCheckboxLabel
        {...hoverProps}
        data-focus-visible={isFocusVisible || undefined}
        data-hovered={isHovered || undefined}
        disabled={isDisabled}
        htmlFor={inputId}
      >
        <BaseRadioCheckboxControl
          borderRadius="borderRadiusCircle"
          disabled={isDisabled}
          element={element + "_CONTROL"}
          type="radio"
        >
          <Dot as="span" data-paste-element={element + "_CONTROL_CIRCLE"}>
            <svg aria-hidden="true" height="100%" viewBox="0 0 16 16" width="100%">
              <circle cx={8} cy={8} fill="currentColor" r={3} />
            </svg>
          </Dot>
        </BaseRadioCheckboxControl>
        <BaseRadioCheckboxLabelText element={element + "_LABEL_TEXT"} fontWeight="fontWeightMedium">
          {children}
        </BaseRadioCheckboxLabelText>
      </BaseRadioCheckboxLabel>
      {helpId && helpText != null && (
        <BaseRadioCheckboxHelpText element={element + "_HELP_TEXT_WRAPPER"} helpTextId={helpId}>
          {helpText}
        </BaseRadioCheckboxHelpText>
      )}
    </Root>
  );
}
