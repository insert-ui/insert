import { Box, Meter, MeterFill, MeterLabel, Text } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Meter" });

function Storage({ value }: { value?: number }) {
  return (
    <Box maxWidth="size20">
      <MeterLabel htmlFor="storage" valueLabel={`${value ?? 0}%`}>
        Storage used
      </MeterLabel>
      <Meter id="storage" value={value} />
    </Box>
  );
}

export const Default = meta.story({ render: () => <Storage value={75} /> });

export const Empty = meta.story({ render: () => <Storage /> });

export const Full = meta.story({ render: () => <Storage value={100} /> });

export const MinMax = meta.story({
  render: () => (
    <Box maxWidth="size40">
      <MeterLabel htmlFor="used" valueLabel="49 GB">
        Storage space used
      </MeterLabel>
      <Meter
        aria-valuetext="49 of 64 GB"
        id="used"
        maxLabel="64 GB"
        maxValue={64}
        minLabel="0 GB"
        value={49}
      />
    </Box>
  ),
});

export const MinOnly = meta.story({
  render: () => (
    <>
      <MeterLabel htmlFor="minimum" valueLabel="75%">
        Storage space
      </MeterLabel>
      <Meter id="minimum" minLabel="0%" value={75} />
    </>
  ),
});

export const MaxOnly = meta.story({
  render: () => (
    <>
      <MeterLabel htmlFor="maximum" valueLabel="75%">
        Storage space
      </MeterLabel>
      <Meter id="maximum" maxLabel="100%" value={75} />
    </>
  ),
});

export const AriaLabel = meta.story({
  render: () => <Meter aria-label="Storage space" id="disk" value={33} />,
});

export const CustomLabel = meta.story({
  render: () => (
    <>
      <Text id="title">Storage space used</Text>
      <Meter
        aria-labelledby="title"
        aria-valuetext="54 of 60 GB"
        id="custom"
        maxLabel="60 GB"
        maxValue={60}
        minLabel="0 GB"
        value={54}
      />
    </>
  ),
});

export const WithHelpText = meta.story({
  render: () => (
    <>
      <MeterLabel htmlFor="quota" valueLabel="54 GB">
        Storage space used
      </MeterLabel>
      <Meter
        aria-describedby="help"
        aria-valuetext="54 of 64 GB"
        id="quota"
        maxLabel="64 GB"
        maxValue={64}
        minLabel="0 GB"
        value={54}
      />
      <Text id="help">Additional storage may be purchased on your account page.</Text>
    </>
  ),
});

export const Wrapped = meta.story({
  render: () => (
    <Box maxWidth="size20">
      <MeterLabel htmlFor="account" valueLabel="54,730 is the current value of this Meter">
        Storage space used on this account that belongs to you
      </MeterLabel>
      <Meter
        aria-describedby="hint"
        aria-valuetext="54,730 of 600,000 GB"
        id="account"
        maxLabel="000000600000GB"
        maxValue={600_000}
        minLabel="000000000000GB"
        value={54_730}
      />
      <Text id="hint">Helpful text</Text>
    </Box>
  ),
});

export const Customized = meta.story({
  render: () => (
    <Box maxWidth="size30">
      <MeterLabel htmlFor="first" valueLabel="70">
        Storage space
      </MeterLabel>
      <Meter id="first" maxLabel="100" minLabel="0" value={70} />
      <MeterLabel
        color="colorTextError"
        element="FOO_LABEL"
        htmlFor="second"
        valueLabel={
          <Text as="span" color="colorTextError" fontWeight="fontWeightBold">
            30
          </Text>
        }
      >
        Storage space
      </MeterLabel>
      <Meter element="FOO" id="second" maxLabel="100" minLabel="0" value={30}>
        <MeterFill backgroundColor="colorBackgroundDestructiveStrong" />
      </Meter>
    </Box>
  ),
});

export const NonzeroMinimum = meta.story({
  render: () => (
    <>
      <MeterLabel htmlFor="balance" valueLabel="$4,500">
        Account balance paid
      </MeterLabel>
      <Meter
        aria-valuetext="$4,500 paid"
        id="balance"
        maxLabel="$50,000"
        maxValue={50_000}
        minLabel="$2,000"
        minValue={2000}
        value={4500}
      />
    </>
  ),
});
