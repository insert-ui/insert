import { Children, Fragment, isValidElement, type JSX, type ReactNode, useId } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import { token } from "../../../styled-system/tokens/index.js";
import type { StyleProps } from "../../styling/style-props.ts";
import type { SpacingToken } from "../../tokens/types.ts";
import { Box, type BoxProps } from "../box/index.ts";
import { HelpText } from "../help-text/index.ts";
import { Label } from "../label/index.ts";

export type InlineControlGroupProps = Omit<BoxProps<"fieldset">, "as" | "onChange"> & {
  children: ReactNode;
  element?: string;
  errorText?: ReactNode;
  fieldStyleProps?: StyleProps;
  helpText?: ReactNode;
  legend: NonNullable<ReactNode>;
  orientation?: "vertical" | "horizontal";
} & (
    | { i18nRequiredLabel: string; required: boolean }
    | { i18nRequiredLabel?: string; required?: false }
  );

const Root = /* @__PURE__ */ styled(Box<"fieldset">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    borderWidth: "borderWidth0",
    margin: "space0",
    minWidth: "size0",
    padding: "space0",
  },
});

const Field = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&:empty, &:has(> [hidden]:not([hidden="until-found" i]):only-child)': { display: "none" },
    minWidth: "size0",
  },
});

const Fields = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    "--insert-field-spacing": {
      base: "var(--insert-field-base)",
      lg: "var(--insert-field-lg)",
      md: "var(--insert-field-md)",
      sm: "var(--insert-field-sm)",
    },
  },
});

function isSpacingToken(value: StyleProps["marginTop"] | null): value is SpacingToken {
  return typeof value === "string";
}

function spacingValue(value: StyleProps["marginTop"] | null, fallback: string): string {
  return isSpacingToken(value) ? token.var(`spacings.${value}`) : fallback;
}

function pickerSpacing(spacing: StyleProps["marginTop"], horizontal: boolean) {
  if (!spacing) {
    return;
  }

  const [base, sm, md, lg] = isSpacingToken(spacing)
    ? [spacing]
    : Array.isArray(spacing)
      ? spacing
      : [spacing.base, spacing.sm, spacing.md, spacing.lg];

  return {
    "--insert-field-base": spacingValue(base, token.var("spacings.space40")),
    "--insert-field-lg": spacingValue(lg, "var(--insert-field-md)"),
    "--insert-field-md": spacingValue(md, "var(--insert-field-sm)"),
    "--insert-field-sm": spacingValue(sm, "var(--insert-field-base)"),
    marginTop: horizontal ? "var(--insert-field-spacing)" : undefined,
    rowGap: horizontal ? undefined : "var(--insert-field-spacing)",
  };
}

function fields(children: ReactNode, element: string, equalWidth: boolean): ReactNode {
  return Children.map(children, (child) => {
    if (!isValidElement<{ children?: ReactNode }>(child)) {
      return child;
    }

    if (child.type === Fragment) {
      return fields(child.props.children, element, equalWidth);
    }

    return (
      <Field data-paste-element={element + "_FIELD"} flexBasis={equalWidth ? "50%" : undefined}>
        {child}
      </Field>
    );
  });
}

export function InlineControlGroup({
  "aria-describedby": describedBy,
  children,
  disabled,
  element = "INLINE_CONTROL_GROUP",
  errorText,
  fieldStyleProps,
  helpText,
  i18nRequiredLabel,
  legend,
  orientation = "vertical",
  required,
  ...props
}: InlineControlGroupProps): JSX.Element {
  const id = useId();
  const helpId = helpText ? id + "-help" : undefined;
  const errorId = errorText ? id + "-error" : undefined;
  const description = [describedBy, helpId, errorId].filter(Boolean).join(" ");
  const horizontal = orientation === "horizontal";
  const picker = Boolean(fieldStyleProps);

  return (
    <Root
      {...props}
      aria-describedby={description || undefined}
      as="fieldset"
      data-paste-element={element}
      disabled={disabled}
    >
      <Label
        as="legend"
        data-paste-element="LEGEND"
        disabled={disabled}
        i18nRequiredLabel={i18nRequiredLabel}
        marginBottom="space0"
        required={required}
      >
        {legend}
      </Label>
      {helpId && (
        <HelpText id={helpId} marginTop="space0">
          {helpText}
        </HelpText>
      )}
      <Box data-paste-element={element + "_SET"} marginInlineEnd={picker ? undefined : "space20"}>
        <Fields
          columnGap={picker ? "space30" : "space70"}
          display="flex"
          flexDirection={horizontal ? "row" : "column"}
          flexWrap={horizontal && !picker ? "wrap" : "nowrap"}
          marginTop="space40"
          rowGap="space40"
          style={pickerSpacing(fieldStyleProps?.marginTop, horizontal)}
        >
          {fields(children, element, horizontal && picker)}
        </Fields>
        {errorId && (
          <Box data-paste-element={element + "_ERROR_TEXT_WRAPPER"} marginTop="space40">
            <HelpText id={errorId} variant="error">
              {errorText}
            </HelpText>
          </Box>
        )}
      </Box>
    </Root>
  );
}
