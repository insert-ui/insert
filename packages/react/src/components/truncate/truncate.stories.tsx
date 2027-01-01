import { Anchor, Box, Flex, Text, Truncate } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Truncate" });

export const Default = meta.story({
  render: () => (
    <Box maxWidth="size20">
      <Text as="p">
        <Truncate title="Some very long text to truncate">Some very long text to truncate</Truncate>
      </Text>
    </Box>
  ),
});

export const TruncateInAnchor = meta.story({
  render: () => (
    <Box maxWidth="size20">
      <Anchor href="https://paste.twilio.design">
        <Truncate title="A very very long anchor to truncate">
          A very very long anchor to truncate
        </Truncate>
      </Anchor>
    </Box>
  ),
});

const name = "International customer support and account management";

export const InFlex = meta.story({
  render: () => (
    <Flex columnGap="space30">
      <Text as="span">Team</Text>
      <Truncate title={name}>{name}</Truncate>
    </Flex>
  ),
});
