import { Anchor, Box, Footnote, ListItem, OrderedList, Paragraph } from "@insert-ui/react";

export default function Example() {
  return (
    <>
      <Paragraph>
        Use a button for an action
        <Box as="span" paddingX="space10">
          <Footnote>1</Footnote>
        </Box>
        , and a link for navigation
        <Box as="span" paddingX="space10">
          <Footnote>2</Footnote>
        </Box>
        .
      </Paragraph>
      <OrderedList aria-label="Sources">
        <ListItem>
          <Anchor href="/button">Button</Anchor>
        </ListItem>
        <ListItem>
          <Anchor href="/anchor">Anchor</Anchor>
        </ListItem>
      </OrderedList>
    </>
  );
}
