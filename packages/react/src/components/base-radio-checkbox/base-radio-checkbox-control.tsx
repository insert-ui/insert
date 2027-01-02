import type { FC, ReactNode } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import type { StyleProps } from "../../styling/style-props.ts";
import { SiblingIndicator, type SiblingBoxProps } from "../sibling-box/sibling-box.tsx";

export type BaseRadioCheckboxControlProps = Omit<SiblingBoxProps<"span">, "as"> & {
  applyHoverStyles?: boolean;
  children: NonNullable<ReactNode>;
  disabled?: boolean;
  element?: string;
};

const styles = /* @__PURE__ */ cva({
  base: {
    _checkedAndDisabledSibling: {
      backgroundColor: { base: "colorBackground" },
      borderColor: { base: "colorBorderWeak" },
      color: { base: "colorTextWeaker" },
    },
    _checkedAndHoverSibling: {
      backgroundColor: { base: "colorBackgroundPrimaryStronger" },
      borderColor: { base: "colorBorderPrimaryStronger" },
      color: { base: "colorTextWeakest" },
    },
    _checkedAndInvalidAndDisabledSibling: {
      backgroundColor: { base: "colorBackground" },
      borderColor: { base: "colorBorderWeak" },
      color: { base: "colorTextWeaker" },
    },
    _checkedAndInvalidAndHoverSibling: {
      backgroundColor: { base: "colorBackgroundErrorStronger" },
      borderColor: { base: "colorBorderErrorStronger" },
      color: { base: "colorTextWeakest" },
    },
    _checkedAndInvalidSibling: {
      backgroundColor: { base: "colorBackgroundError" },
      borderColor: { base: "colorBorderError" },
      color: { base: "colorTextInverse" },
    },
    _checkedSibling: {
      backgroundColor: { base: "colorBackgroundPrimary" },
      borderColor: { base: "colorBorderPrimary" },
      color: { base: "colorTextInverse" },
    },
    _disabledSibling: {
      backgroundColor: { base: "colorBackground" },
      borderColor: { base: "colorBorderWeak" },
    },
    _hoverSibling: { borderColor: { base: "colorBorderPrimaryStronger" } },
    _invalidAndDisabledSibling: { borderColor: { base: "colorBorderWeak" } },
    _invalidAndHoverSibling: { borderColor: { base: "colorBorderErrorStronger" } },
    _invalidSibling: { borderColor: { base: "colorBorderError" } },
    backgroundColor: { base: "colorBackgroundBody" },
    borderStyle: { base: "solid" },
    borderWidth: { base: "borderWidth10" },
    color: { base: "colorTextWeakest" },
    display: { base: "flex" },
    height: { base: "sizeSquare50" },
    "input:focus-visible + label &, label:is([data-focus-visible], :has(input:focus-visible)) &": {
      boxShadow: "shadowFocus",
      outline: "2px solid token(borderColors.colorBorderPrimaryStrong)",
      outlineOffset: "2px",
    },
    "label:is([data-selected], [data-indeterminate]):where(:not([data-disabled], [data-invalid])) &":
      {
        backgroundColor: "colorBackgroundPrimary",
        borderColor: "colorBorderPrimary",
        color: "colorTextInverse",
      },
    "label:is([data-selected], [data-indeterminate])[data-hovered] &, label[data-pressed] &": {
      backgroundColor: "colorBackgroundPrimaryStronger",
      borderColor: "colorBorderPrimaryStronger",
      color: "colorTextWeakest",
    },

    "label[data-disabled] &": {
      backgroundColor: "colorBackground",
      borderColor: "colorBorderWeak",
      color: "colorTextWeaker",
    },
    "label[data-hovered] &": { borderColor: "colorBorderPrimaryStronger" },
    "label[data-invalid]:is([data-selected], [data-indeterminate]):where(:not([data-disabled])) &":
      {
        backgroundColor: "colorBackgroundError",
        borderColor: "colorBorderError",
        color: "colorTextInverse",
      },
    "label[data-invalid]:where(:not([data-disabled])) &": { borderColor: "colorBorderError" },
    "label[data-invalid][data-hovered]:is([data-selected],[data-indeterminate]) &": {
      backgroundColor: "colorBackgroundErrorStronger",
      borderColor: "colorBorderErrorStronger",
      color: "colorTextWeakest",
    },
    "label[data-invalid][data-hovered] &": { borderColor: "colorBorderErrorStronger" },
    marginBlock: { base: "space10" },
    marginInlineEnd: { base: "space20" },
    width: { base: "sizeSquare50" },
  },
  variants: {
    interaction: {
      disabled: {},
      enabled: {
        _activeSibling: {
          backgroundColor: { base: "colorBackgroundPrimaryStronger" },
          borderColor: { base: "colorBorderPrimaryStronger" },
          color: { base: "colorTextWeakest" },
        },
        _checkedAndActiveSibling: {
          backgroundColor: { base: "colorBackgroundPrimaryStronger" },
          borderColor: { base: "colorBorderPrimaryStronger" },
          color: { base: "colorTextWeakest" },
        },
      },
    },
    pickerHover: {
      false: { borderColor: { base: "colorBorderStrong" } },
      true: { borderColor: { base: "colorBorderPrimaryStronger" } },
    },
  },
});

const Control = /* @__PURE__ */ styled<FC<StyleProps>, typeof styles>(SiblingIndicator, styles);

export function BaseRadioCheckboxControl({
  applyHoverStyles = false,
  disabled,
  element = "BASE_RADIO_CHECKBOX_CONTROL",
  type = "checkbox",
  ...props
}: BaseRadioCheckboxControlProps) {
  return (
    <Control
      aria-hidden="true"
      {...props}
      as="span"
      data-mixed-invalid=""
      data-paste-element={element}
      data-sibling-input={type}
      interaction={disabled ? "disabled" : "enabled"}
      pickerHover={applyHoverStyles && !disabled}
    />
  );
}
