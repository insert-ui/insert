"use client";

import {
  useRef,
  type AriaAttributes,
  type ComponentPropsWithRef,
  type JSX,
  type ReactElement,
} from "react";
import { mergeProps, mergeRefs, useHover, useLocale, useSlider, useSliderThumb } from "react-aria";
import { useSliderState } from "react-stately";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { SliderContext } from "./slider-context.ts";
import { SliderTrack } from "./slider-track.tsx";
import { SliderFill } from "./slider-fill.tsx";
import { SliderThumb } from "./slider-thumb.tsx";
import { SliderRangeLabel, RangeLabelContext } from "./slider-range-label.tsx";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";

type RangeLabels =
  | { hideRangeLabels: true; i18nMaxRangeLabel?: string; i18nMinRangeLabel?: string }
  | { hideRangeLabels?: boolean; i18nMaxRangeLabel: string; i18nMinRangeLabel: string };

export type SliderProps = RangeLabels &
  Omit<
    BoxProps,
    | keyof AriaAttributes
    | "role"
    | "onFocus"
    | "onBlur"
    | "onKeyDown"
    | "tabIndex"
    | "as"
    | "children"
    | "dangerouslySetInnerHTML"
    | "onChange"
    | "ref"
    | "defaultValue"
    | "dir"
  > &
  Pick<
    ComponentPropsWithRef<"input">,
    | "ref"
    | "name"
    | "form"
    | "onFocus"
    | "onBlur"
    | "onKeyDown"
    | "aria-label"
    | "aria-labelledby"
    | "aria-describedby"
    | "aria-invalid"
    | "aria-errormessage"
    | "aria-details"
  > & {
    disabled?: boolean;
    element?: string;
    hasError?: boolean;
    id: string;
    maxLabel?: ReactElement;
    maxValue?: number;
    minLabel?: ReactElement;
    minValue?: number;
    numberFormatter?: Intl.NumberFormat;
    onChange?: (value: number) => void;
    onChangeEnd?: (value: number) => void;
    step?: number;
    tabIndex?: 0 | -1;
    thumb?: ReactElement;
    track?: ReactElement;
    trackFill?: ReactElement;
    value?: number;
  };

const defaultFormatter = new Intl.NumberFormat("en-US");

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: { '&[hidden]:not([hidden="until-found" i])': { display: "none" } },
});

export function Slider({
  "aria-describedby": describedBy,
  "aria-details": details,
  "aria-errormessage": errorMessage,
  "aria-invalid": invalid,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  disabled,
  element = "SLIDER",
  form,
  hasError,
  hideRangeLabels,
  i18nMaxRangeLabel,
  i18nMinRangeLabel,
  id,
  maxLabel = <SliderRangeLabel />,
  maxValue = 100,
  minLabel = <SliderRangeLabel />,
  minValue = 0,
  name,
  numberFormatter = defaultFormatter,
  onBlur,
  onChange,
  onChangeEnd,
  onFocus,
  onKeyDown,
  ref,
  step,
  tabIndex,
  thumb = <SliderThumb />,
  track = <SliderTrack />,
  trackFill = <SliderFill />,
  value,
  ...props
}: SliderProps): JSX.Element {
  const inputRef = useRef<HTMLInputElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const { direction } = useLocale();

  const state = useSliderState<number>({
    defaultValue: minValue,
    isDisabled: disabled,
    maxValue,
    minValue,
    numberFormatter,
    onChange,
    onChangeEnd,
    step,
    value,
  });

  const { trackProps } = useSlider(
    {
      "aria-labelledby": labelledBy ?? id,
      isDisabled: disabled,
    },
    state,
    trackRef,
  );

  const { inputProps, isDragging, isFocused, thumbProps } = useSliderThumb(
    {
      form,
      index: 0,
      inputRef,
      name,
      trackRef,
    },
    state,
  );

  const { hoverProps, isHovered } = useHover({ isDisabled: disabled });

  const sliderState = disabled
    ? "disabled"
    : hasError
      ? isHovered
        ? "errorHover"
        : "error"
      : isDragging || (isHovered && !isFocused)
        ? "active"
        : "default";

  return (
    <Root {...props} data-paste-element={element} dir={direction}>
      <SliderContext
        value={{
          element,
          focused: isFocused || isDragging,
          percent: state.getThumbPercent(0),
          sliderState,
        }}
      >
        <Box
          {...trackProps}
          {...hoverProps}
          alignItems="center"
          cursor={disabled ? "not-allowed" : "pointer"}
          data-paste-element={element + "_TRACK_CONTAINER"}
          display="flex"
          height="sizeBase60"
          marginInline="space40"
          ref={trackRef}
        >
          <Box data-paste-element={element + "_TRACK"} flexGrow={1} position="relative">
            {track}
            {trackFill}
            <Box {...thumbProps} top="50%">
              {thumb}
              <ScreenReaderOnly>
                <input
                  {...mergeProps(inputProps, { onBlur, onFocus, onKeyDown })}
                  aria-describedby={describedBy}
                  aria-details={details}
                  aria-errormessage={errorMessage}
                  aria-invalid={hasError || invalid}
                  aria-label={labelledBy ? undefined : label}
                  aria-labelledby={labelledBy}
                  id={id}
                  ref={mergeRefs(inputRef, ref)}
                  tabIndex={disabled ? undefined : (tabIndex ?? inputProps.tabIndex)}
                />
              </ScreenReaderOnly>
            </Box>
          </Box>
        </Box>
      </SliderContext>
      {!hideRangeLabels && (
        <Box
          color="colorTextWeak"
          columnGap="space20"
          data-paste-element={element + "_RANGE_LABELS"}
          display="flex"
          fontSize="fontSize30"
          fontWeight="fontWeightNormal"
          justifyContent="space-between"
          lineHeight="lineHeight30"
          overflowWrap="anywhere"
        >
          <RangeLabelContext
            value={{
              element: element + "_RANGE_LABELS_MIN",
              prefix: i18nMinRangeLabel,
              value: numberFormatter.format(minValue),
            }}
          >
            {minLabel}
          </RangeLabelContext>
          <RangeLabelContext
            value={{
              element: element + "_RANGE_LABELS_MAX",
              end: true,
              prefix: i18nMaxRangeLabel,
              value: numberFormatter.format(maxValue),
            }}
          >
            {maxLabel}
          </RangeLabelContext>
        </Box>
      )}
    </Root>
  );
}
