import { Children, Fragment, isValidElement, type JSX, type ReactNode, useId } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import type { StyleProps } from "../../styling/style-props.ts";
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
    columnGap: { base: "space30" },
    display: "flex",
    marginTop: { base: "space40" },
    rowGap: { base: "space40" },
  },
});

function fields(
  children: ReactNode,
  element: string,
  styles: StyleProps,
  equalWidth: boolean,
): ReactNode {
  return Children.map(children, (child) => {
    if (!isValidElement<{ children?: ReactNode }>(child)) {
      return child;
    }

    if (child.type === Fragment) {
      return fields(child.props.children, element, styles, equalWidth);
    }

    return (
      <Field
        flexBasis={equalWidth ? "50%" : undefined}
        {...styles}
        data-paste-element={element + "_FIELD"}
      >
        {child}
      </Field>
    );
  });
}

export function InlineControlGroup(props: InlineControlGroupProps): JSX.Element {
  return <InlineControlGroupLayout {...props} />;
}

export function InlineControlGroupLayout({
  "aria-describedby": describedBy,
  children,
  disabled,
  element = "INLINE_CONTROL_GROUP",
  errorText,
  fieldStyleProps,
  helpText,
  i18nRequiredLabel,
  legend,
  legendDisabled,
  orientation = "vertical",
  required,
  ...props
}: InlineControlGroupProps & { legendDisabled?: boolean }): JSX.Element {
  const id = useId();
  const helpId = helpText ? id + "-help" : undefined;
  const errorId = errorText ? id + "-error" : undefined;
  const description = [describedBy, helpId, errorId].filter(Boolean).join(" ");
  const horizontal = orientation === "horizontal";
  const { marginRight, marginTop, ...styles } = fieldStyleProps ?? {};
  const fieldStyles = horizontal ? styles : { marginRight, ...styles };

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
        disabled={legendDisabled ?? disabled}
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
      <Box
        data-paste-element={element + "_SET"}
        marginInlineEnd={fieldStyleProps ? undefined : "space20"}
      >
        <Fields
          columnGap={fieldStyleProps ? marginRight : "space70"}
          flexDirection={horizontal ? "row" : "column"}
          flexWrap={horizontal && !fieldStyleProps ? "wrap" : "nowrap"}
          marginTop={horizontal ? marginTop : undefined}
          rowGap={horizontal ? undefined : marginTop}
        >
          {fields(children, element, fieldStyles, horizontal && Boolean(fieldStyleProps))}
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
