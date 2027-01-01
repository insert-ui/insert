import { Box, Separator, Stack, Text } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Separator" });

function Paragraph() {
  return <Text as="p">Nulla vitae elit libero, a pharetra augue.</Text>;
}

function Paragraphs({ responsive = false }) {
  return (
    <Stack gap={responsive ? ["space20", "space60", "space100"] : "space70"} orientation="vertical">
      <Paragraph />
      <Separator orientation="horizontal" />
      <Paragraph />
      <Separator orientation="horizontal" />
      <Paragraph />
      <Separator orientation="horizontal" />
      <Paragraph />
    </Stack>
  );
}

function Card() {
  return (
    <Box backgroundColor="colorBackground" flex="1" overflowWrap="anywhere" padding="space40">
      <Text as="h2" fontWeight="fontWeightBold">
        An Example Card
      </Text>
      <Paragraph />
    </Box>
  );
}

function Cards({ responsive = false }) {
  return (
    <Box display="flex" gap={responsive ? ["space20", "space60", "space190"] : "space70"}>
      <Card />
      <Separator orientation="vertical" />
      <Card />
      <Separator orientation="vertical" />
      <Card />
    </Box>
  );
}

export const Horizontal = meta.story({ render: () => <Paragraphs /> });

export const Vertical = meta.story({
  render: () => (
    <Stack gap="space70" orientation="vertical">
      <Box display="flex" gap="space40" overflowWrap="anywhere">
        <Text as="span">Option 1</Text>
        <Separator orientation="vertical" />
        <Text as="span">Option 2</Text>
        <Separator orientation="vertical" />
        <Text as="span">Option 3</Text>
        <Separator orientation="vertical" />
        <Text as="span">Option 4</Text>
        <Separator orientation="vertical" />
        <Text as="span">Option 5</Text>
      </Box>
      <Cards />
    </Stack>
  ),
});

export const Responsive = meta.story({
  render: () => (
    <Stack gap="space70" orientation="vertical">
      <Paragraphs responsive />
      <Cards responsive />
    </Stack>
  ),
});

export const Customized = meta.story({
  render: () => (
    <Stack gap="space70" orientation="vertical">
      <Text as="strong">Default</Text>
      <Separator orientation="horizontal" />
      <Card />
      <Separator orientation="horizontal" />
      <Card />
      <Text as="strong">Customized</Text>
      <Separator
        borderBottomWidth="borderWidth40"
        borderColor="colorBorderDestructive"
        orientation="horizontal"
      />
      <Card />
      <Separator
        borderBottomWidth="borderWidth40"
        borderColor="colorBorderDestructive"
        orientation="horizontal"
      />
      <Card />
      <Text as="strong">Individually styled</Text>
      <Separator
        borderBottomWidth="borderWidth30"
        borderColor="colorBorderPrimary"
        orientation="horizontal"
      />
      <Card />
      <Separator
        borderBottomWidth="borderWidth40"
        borderColor="colorBorderSuccess"
        borderStyle="dashed"
        orientation="horizontal"
      />
      <Card />
    </Stack>
  ),
});
