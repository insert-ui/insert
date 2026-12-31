import { Button, ScreenReaderOnly, Text } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "ScreenReaderOnly" });

export const SupplementalText = meta.story({
  render: () => (
    <Text as="p">
      $12.00 <ScreenReaderOnly>per month</ScreenReaderOnly>
    </Text>
  ),
});

export const LabelledControl = meta.story({
  render: () => (
    <Button
      _focusVisible={{ outline: "2px solid currentColor", outlineOffset: "4px" }}
      size="small"
      variant="secondary"
    >
      Buy <ScreenReaderOnly>+1 (415) 555-0101</ScreenReaderOnly>
    </Button>
  ),
});

export const SectionHeading = meta.story({
  render: () => (
    <section aria-labelledby="address">
      <ScreenReaderOnly as="h2" id="address">
        Delivery address
      </ScreenReaderOnly>
      <Text as="p">123 Market Street, San Francisco, CA 94105</Text>
    </section>
  ),
});
