"use client";

import { useContext, useId, type ReactNode } from "react";
import { useFocusRing } from "react-aria/useFocusRing";
import { useHover } from "react-aria/useHover";
import { mergeProps } from "react-aria/mergeProps";
import { splitCssProps, styled } from "../../../styled-system/jsx/index.js";
import {
  BaseRadioCheckboxControl,
  BaseRadioCheckboxLabel,
  BaseRadioCheckboxLabelText,
  BaseRadioCheckboxHelpText,
} from "../base-radio-checkbox/index.ts";
import { Box } from "../box/index.ts";
import { RequiredDot } from "../label/index.ts";
import { MediaBody, MediaFigure, MediaObject } from "../media-object/index.ts";
import { CheckboxContext } from "./checkbox-group.tsx";
import { CheckboxIcon } from "./checkbox-icon.tsx";
import { HiddenCheckbox, type HiddenCheckboxProps } from "./hidden-checkbox.tsx";

export type CheckboxFieldProps = Omit<
  HiddenCheckboxProps,
  "checked" | "defaultChecked" | "required" | "indeterminate"
> & {
  children: NonNullable<ReactNode>;
  helpText?: ReactNode;
} & ({ checked: boolean; defaultChecked?: never } | { checked?: never; defaultChecked?: boolean }) &
  (
    | { i18nRequiredLabel: string; required: boolean }
    | { i18nRequiredLabel?: string; required?: false }
  );

export type CheckboxProps = CheckboxFieldProps & {
  hasError?: boolean;
  indeterminate?: boolean;
  isSelectAll?: boolean;
  isSelectAllChild?: boolean;
};

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    "&:has(> input:not(:checked, [aria-checked=mixed])) > label [data-sibling-input] > *": {
      visibility: "hidden",
    },
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: { base: "inline-flex" },
    flexDirection: "column",
    position: "relative",
  },
  variants: {
    panel: {
      true: {
        backgroundColor: { base: "colorBackground" },
        borderRadius: { base: "borderRadius20" },
        display: { base: "flex" },
        padding: { base: "space50" },
      },
    },
  },
});

export function Checkbox(props: CheckboxProps) {
  return <CheckboxLayout {...props} />;
}

export function CheckboxLayout({
  "aria-describedby": description,
  checked,
  children,
  className,
  defaultChecked,
  disabled,
  element = "CHECKBOX",
  hasError,
  helpText,
  hidden,
  i18nRequiredLabel,
  id,
  indeterminate,
  isSelectAll,
  isSelectAllChild,
  name,
  onChange,
  panelElement,
  required,
  style,
  ...props
}: CheckboxProps & { panelElement?: string }) {
  const group = useContext(CheckboxContext);
  const generated = useId();
  const inputId = id ?? generated;
  const helpId = generated + "-help";
  const inactive = disabled || group?.disabled;
  const invalid = hasError ?? (group?.errorText ? true : props["aria-invalid"]);
  const { focusProps, isFocusVisible } = useFocusRing();
  const { hoverProps, isHovered } = useHover({ isDisabled: inactive });
  const [styles, attributes] = splitCssProps(props);

  return (
    <Root
      backgroundColor={isSelectAll ? "colorBackground" : undefined}
      borderRadius={isSelectAll ? "borderRadius20" : undefined}
      paddingBlock={isSelectAll ? "space20" : undefined}
      paddingInline={isSelectAll || isSelectAllChild ? "space30" : undefined}
      {...styles}
      className={className}
      data-insert-input-state=""
      data-paste-element={panelElement ?? element}
      hidden={hidden}
      panel={panelElement !== undefined}
      style={style}
    >
      <HiddenCheckbox
        {...mergeProps(attributes, focusProps)}
        aria-describedby={helpText ? [description, helpId].filter(Boolean).join(" ") : description}
        aria-invalid={invalid}
        checked={checked}
        defaultChecked={defaultChecked}
        disabled={inactive}
        element={element + "_INPUT"}
        id={inputId}
        indeterminate={indeterminate}
        name={name ?? group?.name}
        onChange={(event) => {
          if (checked === undefined) {
            return;
          }

          if (onChange) {
            onChange(event);
          } else {
            group?.onChange?.(event.currentTarget.checked);
          }
        }}
        required={required}
      />
      <BaseRadioCheckboxLabel
        {...hoverProps}
        data-focus-visible={isFocusVisible || undefined}
        data-hovered={isHovered || undefined}
        disabled={inactive}
        htmlFor={inputId}
      >
        <BaseRadioCheckboxControl
          borderRadius="borderRadius20"
          disabled={inactive}
          element={element + "_CONTROL"}
        >
          <CheckboxIcon checked element={element + "_ICON"} indeterminate={indeterminate} />
        </BaseRadioCheckboxControl>
        <BaseRadioCheckboxLabelText
          element={element + "_LABEL_TEXT"}
          fontWeight={isSelectAll ? "fontWeightSemibold" : "fontWeightMedium"}
        >
          <MediaObject>
            {required && (
              <MediaFigure spacing="space20">
                <RequiredDot data-paste-element="REQUIRED_DOT" i18nLabel={i18nRequiredLabel} />
              </MediaFigure>
            )}
            <MediaBody>{children}</MediaBody>
          </MediaObject>
        </BaseRadioCheckboxLabelText>
      </BaseRadioCheckboxLabel>
      {helpText && (
        <BaseRadioCheckboxHelpText element={element + "_HELP_TEXT_WRAPPER"} helpTextId={helpId}>
          {helpText}
        </BaseRadioCheckboxHelpText>
      )}
    </Root>
  );
}
