import type { FC, JSX, ReactNode } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import type { StyleProps } from "../../styling/style-props.ts";
import { Box, type BoxProps } from "../box/index.ts";
import { MediaBody, MediaFigure, MediaObject } from "../media-object/index.ts";
import { Text } from "../text/index.ts";
import { RequiredDot } from "./required-dot.tsx";

export type LabelVariants = "default" | "inverse";

type LabelElement =
  | (Omit<BoxProps<"label">, "as" | "htmlFor"> & { as?: "label"; htmlFor: string | undefined })
  | (BoxProps<"legend"> & { htmlFor?: never })
  | (BoxProps<"div"> & { as: "div"; htmlFor?: never });

type OptionalText =
  | { i18nOptionalLabel: string; optional: boolean }
  | { i18nOptionalLabel?: never; optional?: false };

export type LabelProps = LabelElement &
  OptionalText & {
    children: NonNullable<ReactNode>;
    disabled?: boolean;
    i18nRequiredLabel?: string;
    required?: boolean;
    variant?: LabelVariants;
  };

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    borderBottomWidth: "borderWidth0",
    display: { base: "block" },
    fontSize: "fontSize30",
    fontWeight: "fontWeightMedium",
    lineHeight: "lineHeight30",
    paddingInline: "space0",
    textTransform: "none",
  },
  compoundVariants: [
    { css: { color: "colorTextWeak" }, interaction: "disabled", variant: "default" },
    { css: { color: "colorTextInverseWeaker" }, interaction: "disabled", variant: "inverse" },
  ],
  variants: {
    interaction: {
      disabled: { cursor: "not-allowed" },
      field: { cursor: "pointer" },
      group: { cursor: "default" },
    },
    spacing: {
      field: { marginBottom: { base: "space20" } },
      inline: { marginBottom: { base: "space0" } },
    },
    variant: {
      default: { color: "colorText" },
      inverse: { color: "colorTextInverse" },
    },
  },
});

const Root = /* @__PURE__ */ styled<FC<StyleProps & { children: ReactNode }>, typeof styles>(
  Box,
  styles,
);

export function Label(props: LabelProps): JSX.Element {
  return <LabelLayout {...props} spacing="field" />;
}

export function LabelLayout({
  as = "label",
  children,
  disabled,
  i18nOptionalLabel,
  i18nRequiredLabel,
  optional,
  required,
  spacing,
  variant = "default",
  ...props
}: LabelProps & { spacing: "field" | "inline" }): JSX.Element {
  return (
    <Root
      {...props}
      as={as}
      interaction={disabled ? "disabled" : as === "label" ? "field" : "group"}
      spacing={spacing}
      variant={variant}
    >
      <MediaObject>
        {required && (
          <MediaFigure spacing="space20">
            {i18nRequiredLabel ? (
              <RequiredDot cursor="inherit" i18nLabel={i18nRequiredLabel} />
            ) : (
              <RequiredDot cursor="inherit" decorative />
            )}
          </MediaFigure>
        )}
        <MediaBody>
          {children}
          {optional && (
            <Text
              as="span"
              color={variant === "inverse" ? "colorTextInverseWeaker" : "colorTextWeak"}
              display="inline-block"
              fontStyle="italic"
              marginInlineStart="space20"
            >
              {i18nOptionalLabel}
            </Text>
          )}
        </MediaBody>
      </MediaObject>
    </Root>
  );
}
