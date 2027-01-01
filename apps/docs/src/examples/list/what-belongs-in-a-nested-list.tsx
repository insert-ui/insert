import { Box, Heading, ListItem, Stack, Text, UnorderedList } from "@insert-ui/react";

export default function Example() {
  return (
    <Stack gap="space50" orientation="vertical">
      <Box>
        <Text as="p">Group each animal with its kind.</Text>
        <Box padding="space60">
          <Heading as="h4" variant="heading30">
            Animals
          </Heading>
          <UnorderedList>
            <ListItem>
              Mammals
              <UnorderedList marginBottom="space0">
                <ListItem>Cat</ListItem>
                <ListItem>Dog</ListItem>
              </UnorderedList>
            </ListItem>
            <ListItem>
              Birds
              <UnorderedList marginBottom="space0">
                <ListItem>Chicken</ListItem>
                <ListItem>Turkey</ListItem>
              </UnorderedList>
            </ListItem>
          </UnorderedList>
        </Box>
      </Box>
      <Box>
        <Text as="p">Keep groceries out of the list of mammals.</Text>
        <Box padding="space60">
          <Heading as="h4" variant="heading30">
            Animals
          </Heading>
          <UnorderedList>
            <ListItem>
              Mammals
              <Heading as="h5" variant="heading40">
                Groceries
              </Heading>
              <UnorderedList marginBottom="space0">
                <ListItem>Milk</ListItem>
                <ListItem>Butter</ListItem>
              </UnorderedList>
            </ListItem>
            <ListItem>
              Birds
              <UnorderedList marginBottom="space0">
                <ListItem>Chicken</ListItem>
                <ListItem>Turkey</ListItem>
              </UnorderedList>
            </ListItem>
          </UnorderedList>
        </Box>
      </Box>
    </Stack>
  );
}
