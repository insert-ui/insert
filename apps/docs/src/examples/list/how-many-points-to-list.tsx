import { Box, ListItem, Stack, Text, UnorderedList } from "@insert-ui/react";

export default function Example() {
  return (
    <Stack gap="space50" orientation="vertical">
      <Box>
        <Text as="p">Group related points in a list.</Text>
        <UnorderedList>
          <ListItem>Point one</ListItem>
          <ListItem>Point two</ListItem>
          <ListItem>Point three</ListItem>
        </UnorderedList>
      </Box>
      <Box>
        <Text as="p">Avoid a list for one point.</Text>
        <UnorderedList>
          <ListItem>Point one</ListItem>
        </UnorderedList>
      </Box>
    </Stack>
  );
}
