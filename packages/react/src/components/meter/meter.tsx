"use client";

import type { JSX, ReactElement } from "react";
import { useMeter } from "react-aria/useMeter";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Text } from "../text/index.ts";

export type MeterProps = Omit<
  BoxProps,
  | "as"
  | "children"
  | "dangerouslySetInnerHTML"
  | "role"
  | "aria-valuenow"
  | "aria-valuemin"
  | "aria-valuemax"
> & {
  children?: ReactElement;
  element?: string;
  id: string;
  maxLabel?: string | ReactElement;
  maxValue?: number;
  minLabel?: string | ReactElement;
  minValue?: number;
  value?: number;
};

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none" },
    position: { base: "relative" },
    width: { base: "[100%]" },
  },
});

const Track = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    backgroundColor: { base: "colorBackgroundStrong" },
    borderRadius: { base: "borderRadiusPill" },
    height: { base: "[10px]" },
    overflow: "hidden",
  },
});

const Fill = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    height: "[100%]",
    overflow: "hidden",
  },
});

export function Meter({
  "aria-label": label,
  "aria-labelledby": labelledBy,
  "aria-valuetext": valueText,
  children,
  element = "METER",
  id,
  maxLabel,
  maxValue = 100,
  minLabel,
  minValue = 0,
  value = 0,
  ...props
}: MeterProps): JSX.Element {
  const { meterProps } = useMeter({
    "aria-label": label,
    "aria-labelledby": labelledBy ?? (label == null ? `${id}METER_LABEL` : undefined),
    id,
    maxValue,
    minValue,
    value: Number.isNaN(value) ? minValue : value,
    valueLabel: valueText,
  });

  const current = meterProps["aria-valuenow"] ?? minValue;

  const percentage =
    maxValue > minValue ? Math.round((100 * (current - minValue)) / (maxValue - minValue)) : 0;

  return (
    <Root data-paste-element={element} {...props} {...meterProps}>
      <Track data-paste-element={element + "_BAR"}>
        <Fill
          backgroundColor={children ? undefined : "colorBackgroundPrimaryStronger"}
          borderRadius={percentage === 100 ? "borderRadiusPill" : "borderRadius10"}
          data-paste-element={element + "_FILL"}
          style={{ width: `${percentage}%` }}
        >
          {children}
        </Fill>
      </Track>
      {(minLabel || maxLabel) && (
        <Box
          aria-hidden="true"
          columnGap="space20"
          data-paste-element={element + "_MIN_MAX_WRAPPER"}
          display="flex"
          justifyContent={minLabel ? "space-between" : "flex-end"}
          marginTop="space20"
          overflowWrap="anywhere"
        >
          {minLabel && (
            <Text
              as="span"
              color="colorTextWeak"
              data-paste-element={element + "_MIN"}
              fontWeight="fontWeightNormal"
            >
              {minLabel}
            </Text>
          )}
          {maxLabel && (
            <Text
              as="span"
              color="colorTextWeak"
              data-paste-element={element + "_MAX"}
              fontWeight="fontWeightNormal"
              textAlign="end"
            >
              {maxLabel}
            </Text>
          )}
        </Box>
      )}
    </Root>
  );
}
