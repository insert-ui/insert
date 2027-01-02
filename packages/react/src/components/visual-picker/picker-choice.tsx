"use client";

import { useContext, useId, type ReactNode } from "react";
import { mergeProps } from "react-aria/mergeProps";
import { useFocusRing } from "react-aria/useFocusRing";
import { useHover } from "react-aria/useHover";
import { splitCssProps, styled } from "../../../styled-system/jsx/index.js";
import { BaseRadioCheckboxControl } from "../base-radio-checkbox/index.ts";
import { Box } from "../box/index.ts";
import { CheckboxIcon, HiddenCheckbox, type HiddenCheckboxProps } from "../checkbox/index.ts";
import { HiddenRadio } from "../radio-group/index.ts";
import { HorizontalContext } from "./picker-grid.tsx";

export type PickerChoiceProps = Omit<
  HiddenCheckboxProps,
  "checked" | "defaultChecked" | "indeterminate"
> & {
  children: NonNullable<ReactNode>;
  hasError?: boolean;
  labelText: string;
};

const Card = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    _focusVisible: {
      outline: "2px solid token(borderColors.colorBorderPrimaryStrong)",
      outlineOffset: "2px",
    },
    "@media (forced-colors: active)": {
      "&:has(> input:checked:enabled)": { borderColor: "[Highlight]" },
      "&:has(> input:disabled)": { borderColor: "[GrayText]" },
    },
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    borderRadius: "borderRadius30",
    borderStyle: "solid",
    borderWidth: "borderWidth10",
    display: "flex",
    isolation: "isolate",
    minWidth: "size0",
    padding: "space50",
    position: "relative",
  },
  variants: {
    tone: {
      checkbox: {
        _checked: { borderColor: "colorBorderPrimary" },
        _hover: { borderColor: "colorBorderPrimaryStrong" },
        _mixed: { borderColor: "colorBorderPrimary" },
        borderColor: "colorBorderWeak",
        cursor: "pointer",
      },
      disabled: {
        backgroundColor: "colorBackground",
        borderColor: "colorBorderWeak",
        color: "colorTextWeak",
        cursor: "not-allowed",
      },
      invalid: {
        _hover: { borderColor: "colorBorderErrorStronger" },
        borderColor: "colorBorderError",
        cursor: "pointer",
      },
      radio: {
        _checked: { borderColor: "colorBorderPrimary" },
        _hover: { borderColor: "colorBorderPrimary" },
        borderColor: "colorBorderWeak",
        cursor: "pointer",
      },
    },
  },
});

export function PickerChoice({
  "aria-describedby": description,
  checked,
  children,
  className,
  disabled,
  element,
  hasError,
  hidden,
  id,
  indeterminate,
  labelText,
  style,
  type,
  value,
  ...props
}: PickerChoiceProps & { checked: boolean; indeterminate?: boolean; type: "radio" | "checkbox" }) {
  const horizontal = useContext(HorizontalContext);
  const uid = useId();
  const inputId = id ?? uid;
  const contentId = uid + "-content";
  const radio = type === "radio";
  const part = element ?? (radio ? "VISUAL_PICKER_RADIO" : "VISUAL_PICKER_CHECKBOX");
  const { focusProps, isFocusVisible } = useFocusRing();
  const { hoverProps, isHovered } = useHover({ isDisabled: disabled });
  const [styles, attributes] = splitCssProps(props);

  const input = {
    "aria-label": labelText,
    ...mergeProps(attributes, focusProps),
    "aria-describedby":
      [description, children === labelText ? undefined : contentId].filter(Boolean).join(" ") ||
      undefined,
    "aria-invalid": props["aria-invalid"] ?? hasError,
    checked,
    disabled,
    id: inputId,
  };

  return (
    <Card
      {...hoverProps}
      alignItems={horizontal ? "flex-start" : "center"}
      {...styles}
      className={className}
      data-focus-visible={isFocusVisible || undefined}
      data-hovered={isHovered || undefined}
      data-insert-input-state=""
      data-paste-element={part}
      data-rac=""
      hidden={hidden}
      style={style}
      tone={disabled ? "disabled" : hasError ? "invalid" : type}
    >
      {radio ? (
        <HiddenRadio {...input} value={String(value)} />
      ) : (
        <HiddenCheckbox
          {...input}
          element={part + "_INPUT"}
          indeterminate={indeterminate}
          value={value}
        />
      )}
      <Box
        _after={{ content: '""', inset: "0", position: "absolute", zIndex: "zIndex10" }}
        as="label"
        cursor="inherit"
        data-disabled={disabled || undefined}
        data-focus-visible={isFocusVisible || undefined}
        data-hovered={isHovered || undefined}
        data-indeterminate={indeterminate || undefined}
        data-invalid={hasError || undefined}
        data-selected={checked || undefined}
        htmlFor={inputId}
      >
        <BaseRadioCheckboxControl
          borderRadius={radio ? "borderRadiusCircle" : "borderRadius20"}
          disabled={disabled}
          element={part + "_CONTROL"}
          type={type}
        >
          {radio ? (
            <Box
              as="span"
              data-paste-element={part + "_CONTROL_CIRCLE"}
              lineHeight="lineHeight0"
              size="sizeIcon10"
              visibility={checked ? "visible" : "hidden"}
            >
              <svg aria-hidden="true" height="100%" viewBox="0 0 16 16" width="100%">
                <circle cx={8} cy={8} fill="currentColor" r={3} />
              </svg>
            </Box>
          ) : (
            <CheckboxIcon
              checked={checked}
              element={part + "_ICON"}
              indeterminate={indeterminate}
            />
          )}
        </BaseRadioCheckboxControl>
      </Box>
      <Box
        data-paste-element={part + "_CONTENT"}
        flex="1"
        id={contentId}
        minWidth="size0"
        overflowWrap="anywhere"
        paddingInlineStart="space40"
      >
        {children}
      </Box>
    </Card>
  );
}
