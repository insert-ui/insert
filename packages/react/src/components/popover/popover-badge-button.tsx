"use client";

import type { ComponentPropsWithRef, JSX } from "react";
import { Button } from "react-aria-components/Button";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { BadgeContent, type BadgeBaseProps } from "../badge/badge.tsx";
import { badgeStyles } from "../badge/badge.styles.ts";
import { Box, type BoxProps } from "../box/index.ts";

type ButtonProps = ComponentPropsWithRef<typeof Button>;

type TriggerProps = Omit<ButtonProps, "className"> & {
  buttonClassName?: ButtonProps["className"];
  className?: string;
};

function Trigger({ buttonClassName, className, ...props }: TriggerProps): JSX.Element {
  return (
    <Button
      {...props}
      className={composeRenderProps(buttonClassName, (name) => cx(className, name))}
    />
  );
}

const Action = /* @__PURE__ */ styled(Box<typeof Trigger>, badgeStyles);

export type PopoverBadgeButtonProps = Omit<
  BoxProps<typeof Button>,
  "as" | "className" | "size" | "children"
> &
  Pick<ButtonProps, "className"> & { children: ButtonProps["children"] } & Omit<
    BadgeBaseProps,
    "children"
  >;

export function PopoverBadgeButton({
  children,
  className,
  element = "POPOVER_BADGE",
  size = "default",
  variant,
  ...props
}: PopoverBadgeButtonProps): JSX.Element {
  return (
    <Action
      {...props}
      as={Trigger}
      badgeSize={size}
      buttonClassName={className}
      buttonVariant={variant}
      data-paste-element={element}
      interaction="button"
      variant={variant}
    >
      {composeRenderProps(children, (content) =>
        content == null ? null : (
          <BadgeContent element={element} variant={variant}>
            {content}
          </BadgeContent>
        ),
      )}
    </Action>
  );
}
