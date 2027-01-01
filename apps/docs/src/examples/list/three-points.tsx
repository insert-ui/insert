import { ListItem, OrderedList, UnorderedList } from "@insert-ui/react";

export default function Example() {
  return (
    <>
      <UnorderedList>
        <ListItem>Point one</ListItem>
        <ListItem>Point two</ListItem>
        <ListItem>Point three</ListItem>
      </UnorderedList>
      <OrderedList>
        <ListItem>Point one</ListItem>
        <ListItem>Point two</ListItem>
        <ListItem>Point three</ListItem>
      </OrderedList>
    </>
  );
}
