import { ListItem, OrderedList } from "@insert-ui/react";

export default function Example() {
  return (
    <OrderedList>
      <ListItem>
        Text of the parent list item
        <OrderedList>
          <ListItem>Nested list item</ListItem>
        </OrderedList>
      </ListItem>
    </OrderedList>
  );
}
