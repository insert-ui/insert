import type { JSX, ReactNode } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Icon, type IconProps } from "../icon/index.ts";

type StepButtonProps = Omit<BoxProps<"button">, "type" | "onClick"> & {
  href?: never;
  onClick: NonNullable<BoxProps<"button">["onClick"]>;
};

export type StepProps = {
  children: NonNullable<ReactNode>;
  element?: string;
} & (
  | (BoxProps & { disabled?: never; href?: never; onClick?: never })
  | (BoxProps<"a"> & { disabled?: never; href: string; onClick?: never })
  | StepButtonProps
);

type Props = StepProps & {
  icon: IconProps["icon"];
  status: "complete" | "current" | "error" | "incomplete";
  statusLabel: string;
};

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    alignItems: { base: "stretch" },
    background: { base: "none" },
    border: { base: "none" },
    borderRadius: { base: "borderRadius20" },
    columnGap: { base: "space30" },
    display: { base: "flex" },
    fontFamily: { base: "fontFamilyText" },
    fontSize: { base: "fontSize20" },
    lineHeight: { base: "lineHeight20" },
    margin: { base: "space0" },
    padding: { base: "space0" },
  },
  variants: {
    hoverTone: {
      current: { _hover: { color: "colorTextPrimaryStrongest" } },
      error: { _hover: { color: "colorTextErrorStrongest" } },
      neutral: { _hover: { color: "colorTextPrimary" } },
    },
    interaction: {
      disabled: { cursor: { base: "not-allowed" } },
      enabled: {
        _focus: { boxShadow: "shadowFocus", outline: "2px solid transparent" },
        _hover: { textDecoration: "none" },
        cursor: { base: "pointer" },
      },
      static: { cursor: { base: "default" } },
    },
    tone: {
      current: { color: { base: "colorTextPrimary" } },
      disabled: { color: { base: "colorTextWeaker" } },
      error: { color: { base: "colorTextError" } },
      neutral: { color: { base: "colorTextWeak" } },
    },
    weightVariant: {
      button: { fontWeight: { base: "fontWeightSemibold" } },
      label: { fontWeight: { base: "fontWeightMedium" } },
    },
  },
});

const StepButton = /* @__PURE__ */ styled(Box<"button">, styles);

const StepLink = /* @__PURE__ */ styled(Box<"a">, styles);

const StepLabel = /* @__PURE__ */ styled(Box<"div">, styles);

export function ProgressStep({
  children,
  element,
  icon,
  status,
  statusLabel,
  ...props
}: Props): JSX.Element {
  const interactive = props.as === "button" || props.as === "a";
  const tone = status === "current" || status === "error" ? status : "neutral";

  const appearance = {
    "aria-current": status === "current" ? "step" : props["aria-current"],
    "data-paste-element": element,
    hoverTone: interactive && !props.disabled ? tone : undefined,
    interaction: props.disabled ? "disabled" : interactive ? "enabled" : "static",
    tone: props.disabled ? "disabled" : tone,
    weightVariant: props.as === "button" ? "button" : "label",
  } as const;

  const content = (
    <>
      <Box alignItems="center" as="span" display="flex" flexDirection="column" flexShrink={0}>
        <Icon icon={icon} title={statusLabel} />
      </Box>
      <Box as={interactive ? "span" : "div"} overflowWrap="anywhere" textAlign="start">
        {children}
      </Box>
    </>
  );

  return (
    <Box hidden={props.hidden} role="listitem">
      {props.as === "button" ? (
        <StepButton {...props} {...appearance} type="button">
          {content}
        </StepButton>
      ) : props.as === "a" ? (
        <StepLink {...props} {...appearance}>
          {content}
        </StepLink>
      ) : (
        <StepLabel {...props} {...appearance}>
          {content}
        </StepLabel>
      )}
    </Box>
  );
}
