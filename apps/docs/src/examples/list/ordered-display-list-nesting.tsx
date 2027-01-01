import {
  OrderedDisplayList,
  OrderedDisplayListHeading,
  OrderedDisplayListItem,
  Stack,
} from "@insert-ui/react";

export default function Example() {
  return (
    <div>
      <OrderedDisplayList variant="heading30">
        <OrderedDisplayListItem>
          <OrderedDisplayListHeading as="div">Vivamus sagittiss</OrderedDisplayListHeading>
          <Stack gap="space40" orientation="vertical">
            <div>Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.</div>
            <OrderedDisplayList variant="heading40">
              <OrderedDisplayListItem>
                <OrderedDisplayListHeading as="div">Vivamus sagittiss</OrderedDisplayListHeading>
                Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
              </OrderedDisplayListItem>
              <OrderedDisplayListItem>
                <OrderedDisplayListHeading as="div">Duis mollis</OrderedDisplayListHeading>
                Duis mollis, est non commodo luctus.
              </OrderedDisplayListItem>
            </OrderedDisplayList>
          </Stack>
        </OrderedDisplayListItem>
        <OrderedDisplayListItem>
          <OrderedDisplayListHeading as="div">Duis mollis</OrderedDisplayListHeading>
          Duis mollis, est non commodo luctus.
        </OrderedDisplayListItem>
        <OrderedDisplayListItem>
          <OrderedDisplayListHeading as="div">Vivamus sagittiss</OrderedDisplayListHeading>
          <Stack gap="space40" orientation="vertical">
            <div>Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.</div>
            <OrderedDisplayList variant="heading40">
              <OrderedDisplayListItem>
                <OrderedDisplayListHeading as="div">Vivamus sagittiss</OrderedDisplayListHeading>
                Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.
              </OrderedDisplayListItem>
              <OrderedDisplayListItem>
                <OrderedDisplayListHeading as="div">Duis mollis</OrderedDisplayListHeading>
                Duis mollis, est non commodo luctus.
              </OrderedDisplayListItem>
            </OrderedDisplayList>
          </Stack>
        </OrderedDisplayListItem>
      </OrderedDisplayList>
    </div>
  );
}
