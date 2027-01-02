import type { ReactNode } from "react";
import { css, cx } from "../../../styled-system/css/index.js";
import { SiblingBox, type SiblingBoxProps } from "../sibling-box/index.ts";

export type BaseRadioCheckboxControlProps = Omit<SiblingBoxProps<"span">, "as"> & {
  applyHoverStyles?: boolean;
  children: NonNullable<ReactNode>;
  disabled?: boolean;
  element?: string;
};

const interaction = /* @__PURE__ */ css({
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
  "label[data-invalid]:is([data-selected], [data-indeterminate]):where(:not([data-disabled])) &": {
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
});

export function BaseRadioCheckboxControl({
  applyHoverStyles = false,
  className,
  disabled,
  element = "BASE_RADIO_CHECKBOX_CONTROL",
  ...props
}: BaseRadioCheckboxControlProps) {
  return (
    <SiblingBox
      _activeSibling={
        disabled
          ? undefined
          : {
              backgroundColor: "colorBackgroundPrimaryStronger",
              borderColor: "colorBorderPrimaryStronger",
              color: "colorTextWeakest",
            }
      }
      _checkedAndActiveSibling={
        disabled
          ? undefined
          : {
              backgroundColor: "colorBackgroundPrimaryStronger",
              borderColor: "colorBorderPrimaryStronger",
              color: "colorTextWeakest",
            }
      }
      _checkedAndDisabledSibling={{
        backgroundColor: "colorBackground",
        borderColor: "colorBorderWeak",
        color: "colorTextWeaker",
      }}
      _checkedAndHoverSibling={{
        backgroundColor: "colorBackgroundPrimaryStronger",
        borderColor: "colorBorderPrimaryStronger",
        color: "colorTextWeakest",
      }}
      _checkedAndInvalidAndDisabledSibling={{
        backgroundColor: "colorBackground",
        borderColor: "colorBorderWeak",
        color: "colorTextWeaker",
      }}
      _checkedAndInvalidAndHoverSibling={{
        backgroundColor: "colorBackgroundErrorStronger",
        borderColor: "colorBorderErrorStronger",
        color: "colorTextWeakest",
      }}
      _checkedAndInvalidSibling={{
        backgroundColor: "colorBackgroundError",
        borderColor: "colorBorderError",
        color: "colorTextInverse",
      }}
      _checkedSibling={{
        backgroundColor: "colorBackgroundPrimary",
        borderColor: "colorBorderPrimary",
        color: "colorTextInverse",
      }}
      _disabledSibling={{ backgroundColor: "colorBackground", borderColor: "colorBorderWeak" }}
      _hoverSibling={{ borderColor: "colorBorderPrimaryStronger" }}
      _invalidAndDisabledSibling={{ borderColor: "colorBorderWeak" }}
      _invalidAndHoverSibling={{ borderColor: "colorBorderErrorStronger" }}
      _invalidSibling={{ borderColor: "colorBorderError" }}
      as="span"
      backgroundColor="colorBackgroundBody"
      borderColor={
        applyHoverStyles && !disabled ? "colorBorderPrimaryStronger" : "colorBorderStrong"
      }
      borderStyle="solid"
      borderWidth="borderWidth10"
      color="colorTextWeakest"
      display="flex"
      height="sizeSquare50"
      marginBlock="space10"
      marginInlineEnd="space20"
      width="sizeSquare50"
      {...props}
      className={cx(interaction, className)}
      data-paste-element={element}
    />
  );
}
