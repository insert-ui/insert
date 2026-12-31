import { Box, Stack, Text, type StackOrientation } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Stack" });

function Cards({ orientation }: { orientation: StackOrientation }) {
  return (
    <Stack gap="space40" orientation={orientation}>
      {["First", "Second", "Third"].map((name) => (
        <Box backgroundColor="colorBackground" key={name} padding="space50">
          <Text as="h2" fontWeight="fontWeightBold">
            {name} card
          </Text>
          {name === "Second" && <Text as="p">This card has more content.</Text>}
        </Box>
      ))}
    </Stack>
  );
}

export const Vertical = meta.story({ render: () => <Cards orientation="vertical" /> });

export const Horizontal = meta.story({ render: () => <Cards orientation="horizontal" /> });

export const Responsive = meta.story({
  render: () => <Cards orientation={["vertical", "horizontal", "vertical", "horizontal"]} />,
});

export const OneChild = meta.story({
  render: () => (
    <Stack
      backgroundColor="colorBackgroundStrong"
      display="inline-flex"
      gap="space60"
      orientation="horizontal"
    >
      {null}
      <Box backgroundColor="colorBackground" padding="space40">
        Only item
      </Box>
      {null}
    </Stack>
  ),
});

export const Customized = meta.story({
  render: () => (
    <Stack
      aria-label="Account"
      as="section"
      backgroundColor="colorBackground"
      gap={["space20", "space60"]}
      orientation={["vertical", null, "horizontal"]}
      padding="space40"
    >
      <Text as="strong" flex="1" fontWeight="fontWeightBold">
        Account status
      </Text>
      <Text as="span" color="colorTextWarning" flex="1">
        Payment due
      </Text>
    </Stack>
  ),
});
