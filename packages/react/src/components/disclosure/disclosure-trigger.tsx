"use client";

import type { ComponentPropsWithRef, JSX } from "react";
import { Button } from "react-aria-components/Button";
import { composeRenderProps } from "react-aria-components/composeRenderProps";
import { cx } from "../../../styled-system/css/index.js";
import type { BoxProps } from "../box/index.ts";

type ButtonProps = ComponentPropsWithRef<typeof Button>;

export type TriggerProps = Omit<BoxProps<typeof Button>, "as" | "className"> &
  Pick<ButtonProps, "className"> & { element?: string };

export function TriggerButton({
  buttonClassName,
  className,
  slot = "trigger",
  ...props
}: Omit<ButtonProps, "className"> & {
  buttonClassName?: ButtonProps["className"];
  className?: string;
}): JSX.Element {
  return (
    <Button
      {...props}
      className={composeRenderProps(buttonClassName, (name) => cx(className, name))}
      slot={slot}
    />
  );
}
