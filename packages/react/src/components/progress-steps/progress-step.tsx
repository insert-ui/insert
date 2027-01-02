import type { JSX, ReactNode } from "react";
import { Box, type BoxProps } from "../box/index.ts";
import { Icon, type IconProps } from "../icon/index.ts";

type StepButton = Omit<BoxProps<"button">, "type" | "onClick"> & {
  href?: never;
  onClick: NonNullable<BoxProps<"button">["onClick"]>;
};

export type StepProps = {
  children: NonNullable<ReactNode>;
  element?: string;
} & (
  | (BoxProps & { disabled?: never; href?: never; onClick?: never })
  | (BoxProps<"a"> & { disabled?: never; href: string; onClick?: never })
  | StepButton
);

type Props = StepProps & {
  icon: IconProps["icon"];
  status: "complete" | "current" | "error" | "incomplete";
  statusLabel: string;
};

export function ProgressStep({
  children,
  element,
  icon,
  status,
  statusLabel,
  ...props
}: Props): JSX.Element {
  const interactive = props.as === "button" || props.as === "a";
  const current = status === "current";
  const error = status === "error";

  return (
    <Box hidden={props.hidden} role="listitem">
      <Box<"button" | "a" | "div">
        _focus={
          interactive ? { boxShadow: "shadowFocus", outline: "2px solid transparent" } : undefined
        }
        _hover={
          interactive && !props.disabled
            ? {
                color: current
                  ? "colorTextPrimaryStrongest"
                  : error
                    ? "colorTextErrorStrongest"
                    : "colorTextPrimary",
                textDecoration: "none",
              }
            : undefined
        }
        alignItems="stretch"
        background="none"
        border="none"
        borderRadius="borderRadius20"
        color={
          props.disabled
            ? "colorTextWeaker"
            : current
              ? "colorTextPrimary"
              : error
                ? "colorTextError"
                : "colorTextWeak"
        }
        columnGap="space30"
        cursor={props.disabled ? "not-allowed" : interactive ? "pointer" : "default"}
        data-paste-element={element}
        display="flex"
        fontFamily="fontFamilyText"
        fontSize="fontSize20"
        fontWeight={props.as === "button" ? "fontWeightSemibold" : "fontWeightMedium"}
        lineHeight="lineHeight20"
        margin="space0"
        padding="space0"
        {...props}
        aria-current={current ? "step" : props["aria-current"]}
        {...(props.as === "button" ? { type: "button" as const } : {})}
      >
        <Box alignItems="center" as="span" display="flex" flexDirection="column" flexShrink={0}>
          <Icon icon={icon} title={statusLabel} />
        </Box>
        <Box as={interactive ? "span" : "div"} overflowWrap="anywhere" textAlign="start">
          {children}
        </Box>
      </Box>
    </Box>
  );
}
