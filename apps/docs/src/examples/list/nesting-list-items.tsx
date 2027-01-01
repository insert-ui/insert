import { ListItem, OrderedList, UnorderedList } from "@insert-ui/react";

export default function Example() {
  return (
    <div>
      <OrderedList>
        <ListItem>
          Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
          <UnorderedList marginBottom="space0">
            <ListItem>
              Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
            </ListItem>
            <ListItem>Duis mollis, est non commodo luctus.</ListItem>
          </UnorderedList>
        </ListItem>
        <ListItem>Duis mollis, est non commodo luctus.</ListItem>
      </OrderedList>
      <UnorderedList>
        <ListItem>
          Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
          <OrderedList marginBottom="space0">
            <ListItem>
              Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
            </ListItem>
            <ListItem>Duis mollis, est non commodo luctus.</ListItem>
          </OrderedList>
        </ListItem>
        <ListItem>Duis mollis, est non commodo luctus.</ListItem>
      </UnorderedList>
    </div>
  );
}
