import { Box, Label, Slider, Text, type SliderProps } from "@insert-ui/react";
import { useState } from "react";
import { I18nProvider } from "react-aria-components";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Slider" });

const percent = new Intl.NumberFormat("en-US", { style: "percent" });

function Field({
  hasError,
  title,
  value: initial,
  ...props
}: SliderProps & { title: string; value: number }) {
  const [value, setValue] = useState(initial);

  const invalid = hasError && value >= 30;

  return (
    <Box maxWidth="size40">
      <Label
        disabled={props.disabled}
        htmlFor={props.id}
        i18nRequiredLabel="Required"
        required={hasError}
      >
        {title}
      </Label>
      <Slider {...props} hasError={invalid} onChange={setValue} value={value} />
      {hasError && (
        <Text color={invalid ? "colorTextError" : "colorTextWeak"} id="error">
          Choose fewer than 30 radios.
        </Text>
      )}
      <Text as="output" htmlFor={props.id}>
        You selected {props.numberFormatter?.format(value) ?? value}
      </Text>
    </Box>
  );
}

export const Default = meta.story({
  render: () => (
    <Field
      i18nMaxRangeLabel="Maximum value:"
      i18nMinRangeLabel="Minimum value:"
      id="volume"
      maxValue={1}
      numberFormatter={percent}
      step={0.01}
      title="Volume"
      value={0.75}
    />
  ),
});

export const Disabled = meta.story({
  render: () => (
    <Field
      disabled
      i18nMaxRangeLabel="Maximum value:"
      i18nMinRangeLabel="Minimum value:"
      id="volume"
      maxValue={1}
      numberFormatter={percent}
      step={0.01}
      title="Volume"
      value={0.01}
    />
  ),
});

export const Error = meta.story({
  render: () => (
    <Field
      aria-describedby="error"
      hasError
      i18nMaxRangeLabel="Maximum value:"
      i18nMinRangeLabel="Minimum value:"
      id="radios"
      title="How many radios do you own?"
      value={32}
    />
  ),
});

export const CustomRange = meta.story({
  render: () => (
    <Field
      i18nMaxRangeLabel="Maximum value:"
      i18nMinRangeLabel="Minimum value:"
      id="brightness"
      maxValue={0.8}
      minValue={0.5}
      numberFormatter={percent}
      step={0.01}
      title="Screen brightness"
      value={0.55}
    />
  ),
});

export const CustomStep = meta.story({
  render: () => (
    <Field
      i18nMaxRangeLabel="Maximum value:"
      i18nMinRangeLabel="Minimum value:"
      id="players"
      step={25}
      title="Player count"
      value={25}
    />
  ),
});

export const HiddenRangeLabels = meta.story({
  render: () => <Field hideRangeLabels id="scale" title="Scale" value={32} />,
});

export const Wrapped = meta.story({
  render: () => (
    <Box maxWidth="size20">
      <Field
        i18nMaxRangeLabel="Maximum value:"
        i18nMinRangeLabel="Minimum value:"
        id="volume"
        maxValue={100_000_000_000}
        minValue={10_000_000}
        numberFormatter={percent}
        step={0.01}
        title="Volume"
        value={10_000_000}
      />
    </Box>
  ),
});

export const CustomizedSlider = meta.story({
  render: () => (
    <Field
      {...{
        '& [data-paste-element="PLAYERS_RANGE_LABELS_MAX"]': { fontSize: "fontSize80" },
        '& [data-paste-element="PLAYERS_RANGE_LABELS_MIN"]': { fontSize: "fontSize70" },
        '& [data-paste-element="PLAYERS_RANGE_LABELS"]': {
          color: "colorTextSuccess",
          fontSize: "fontSize50",
          fontWeight: "fontWeightBold",
        },
        '& [data-paste-element="PLAYERS_THUMB"]': {
          backgroundColor: "colorBackgroundStrongest",
          borderRadius: "borderRadius0",
          size: "sizeBase80",
        },
        '& [data-paste-element="PLAYERS_TRACK_BACKGROUND"]': {
          backgroundColor: "colorBackgroundStrongest",
        },
        '& [data-paste-element="PLAYERS_TRACK_CONTAINER"]': {
          borderColor: "colorBorder",
          borderStyle: "solid",
          borderWidth: "borderWidth10",
          height: "sizeBase80",
        },
        '& [data-paste-element="PLAYERS_TRACK_FILL"]': {
          backgroundColor: "colorBackgroundSuccess",
        },
        '& [data-paste-element="PLAYERS_TRACK"]': { height: "sizeBase20" },
      }}
      _focusWithin={{ borderColor: "colorBorderPrimary" }}
      borderColor="colorBorder"
      borderRadius="borderRadius20"
      borderStyle="solid"
      borderWidth="borderWidth10"
      element="PLAYERS"
      i18nMaxRangeLabel="Maximum value:"
      i18nMinRangeLabel="Minimum value:"
      id="players"
      padding="space40"
      title="Player count"
      value={32}
    />
  ),
});

export const RightToLeft = meta.story({
  render: () => (
    <I18nProvider locale="ar">
      <Slider
        aria-label="الصوت"
        i18nMaxRangeLabel="الحد الأقصى"
        i18nMinRangeLabel="الحد الأدنى"
        id="volume"
        numberFormatter={new Intl.NumberFormat("ar")}
      />
    </I18nProvider>
  ),
});
