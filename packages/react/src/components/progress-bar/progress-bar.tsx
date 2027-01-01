"use client";

import type { JSX, ReactElement } from "react";
import { useProgressBar } from "react-aria/useProgressBar";
import { styled } from "../../../styled-system/jsx/index.js";
import { FillContext, ProgressBarFill } from "./progress-bar-fill.tsx";
import { Box, type BoxProps } from "../box/index.ts";
import { SkeletonLoader } from "../skeleton-loader/index.ts";

export type ProgressBarProps = Omit<
  BoxProps,
  | "as"
  | "children"
  | "dangerouslySetInnerHTML"
  | "role"
  | "aria-valuenow"
  | "aria-valuemin"
  | "aria-valuemax"
  | "aria-valuetext"
> & {
  children?: ReactElement;
  disabled?: boolean;
  element?: string;
  formatOptions?: Intl.NumberFormatOptions;
  hasError?: boolean;
  isIndeterminate?: boolean;
  maxValue?: number;
  minValue?: never;
  value?: number;
  valueLabel?: string;
};

const Track = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    borderRadius: { base: "borderRadiusPill" },
    height: { base: "sizeBase20" },
    overflow: { base: "hidden" },
    position: { base: "relative" },
    width: { base: "[100%]" },
  },
});

export function ProgressBar({
  "aria-label": label,
  "aria-labelledby": labelledBy,
  children,
  disabled,
  element = "PROGRESS_BAR",
  formatOptions,
  hasError,
  id,
  isIndeterminate,
  maxValue = 100,
  value = 0,
  valueLabel,
  ...props
}: ProgressBarProps): JSX.Element {
  const { progressBarProps } = useProgressBar({
    "aria-label": label,
    "aria-labelledby": labelledBy ?? (id && !label ? `${id}PROGRESS_BAR_LABEL` : undefined),
    formatOptions,
    id,
    isIndeterminate,
    maxValue,
    value: Number.isNaN(value) ? 0 : value,
    valueLabel,
  });

  const current = progressBarProps["aria-valuenow"] ?? 0;
  const percent = maxValue > 0 ? Math.round((current / maxValue) * 100) : 0;

  return (
    <Track
      aria-disabled={disabled || undefined}
      backgroundColor={disabled ? "colorBackground" : "colorBackgroundStrong"}
      data-paste-element={element}
      {...props}
      {...progressBarProps}
    >
      {isIndeterminate ? (
        <SkeletonLoader aria-hidden />
      ) : (
        <FillContext value={{ disabled, element, hasError, percent }}>
          {children ?? <ProgressBarFill />}
        </FillContext>
      )}
    </Track>
  );
}
