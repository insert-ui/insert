"use client";

import { useContext, useId, useRef, type JSX, type ReactNode } from "react";
import { mergeProps, mergeRefs, useHover, useSwitch } from "react-aria";
import { useToggleState } from "react-stately";
import { splitCssProps, styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { HelpText } from "../help-text/index.ts";
import { Label, RequiredDot } from "../label/index.ts";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";
import { SwitchGroupContext } from "./switch-group.tsx";
import { SwitchControl } from "./switch-control.tsx";

export type SwitchProps = Omit<
  BoxProps<"input">,
  | "as"
  | "type"
  | "role"
  | "aria-checked"
  | "children"
  | "dangerouslySetInnerHTML"
  | "checked"
  | "defaultChecked"
  | "required"
> & {
  children: NonNullable<ReactNode>;
  controlProps?: Omit<BoxProps<"span">, "as" | "children">;
  element?: string;
  hasError?: boolean;
  helpText?: ReactNode;
  knobProps?: Omit<BoxProps<"span">, "as" | "children">;
} & ({ checked: boolean; defaultChecked?: never } | { checked?: never; defaultChecked?: boolean }) &
  (
    | { i18nRequiredLabel: string; required: boolean }
    | { i18nRequiredLabel?: string; required?: false }
  );

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    display: { base: "inline-flex" },
    flexDirection: "column",
    maxWidth: "[100%]",
    position: "relative",
  },
});

export function Switch({
  "aria-describedby": describedBy,
  "aria-invalid": invalid,
  checked,
  children,
  className,
  controlProps,
  defaultChecked,
  disabled,
  element = "SWITCH",
  form,
  hasError,
  helpText,
  hidden,
  i18nRequiredLabel,
  id,
  knobProps,
  name,
  onChange,
  readOnly,
  ref,
  required,
  style,
  value,
  ...props
}: SwitchProps): JSX.Element {
  const group = useContext(SwitchGroupContext);
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helpId = helpText ? generatedId + "-help" : undefined;
  const input = useRef<HTMLInputElement>(null);
  const isDisabled = disabled ?? group?.disabled ?? false;

  const error =
    hasError ?? (invalid == null ? group?.hasError : invalid !== false && invalid !== "false");

  const state = useToggleState({
    defaultSelected: defaultChecked,
    isReadOnly: readOnly,
    isSelected: checked,
  });

  const { inputProps, isPressed, isSelected } = useSwitch(
    { children, form, isDisabled, isReadOnly: readOnly, name: name ?? group?.name },
    state,
    input,
  );

  const { hoverProps, isHovered } = useHover({ isDisabled });
  const [styles, attributes] = splitCssProps(props);

  return (
    <Root
      {...styles}
      className={className}
      data-paste-element={element}
      hidden={hidden}
      style={style}
    >
      <Label {...hoverProps} disabled={isDisabled} htmlFor={inputId} marginBottom="space0">
        <ScreenReaderOnly>
          <input
            {...mergeProps(inputProps, attributes)}
            aria-describedby={[describedBy, helpId].filter(Boolean).join(" ") || undefined}
            aria-invalid={invalid ?? error}
            id={inputId}
            onChange={(event) => {
              inputProps.onChange?.(event);

              if (readOnly || checked === undefined) {
                return;
              }

              if (onChange) {
                onChange(event);
              } else {
                group?.onChange?.(event.currentTarget.checked);
              }
            }}
            ref={mergeRefs(input, ref)}
            required={required}
            value={value}
          />
        </ScreenReaderOnly>
        <Box alignItems="flex-start" as="span" display="flex" gap="space30">
          <SwitchControl
            controlProps={controlProps}
            disabled={isDisabled}
            element={element}
            hovered={isHovered}
            invalid={Boolean(error)}
            knobProps={knobProps}
            pressed={isPressed}
            selected={isSelected}
          />
          <Box
            as="span"
            data-paste-element={element + "_LABEL_TEXT"}
            display="flex"
            fontWeight="fontWeightMedium"
            gap="space20"
          >
            {required && <RequiredDot i18nLabel={i18nRequiredLabel} />}
            <Box as="span">{children}</Box>
          </Box>
        </Box>
      </Label>
      {helpId && (
        <HelpText
          element={element + "_HELP_TEXT"}
          id={helpId}
          marginInlineStart="space100"
          marginTop="space0"
          paddingInlineStart="space10"
          variant={error ? "error" : "default"}
        >
          {helpText}
        </HelpText>
      )}
    </Root>
  );
}
