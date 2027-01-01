import {
  List,
  ListItem,
  OrderedDisplayList,
  OrderedDisplayListHeading,
  OrderedDisplayListItem,
  OrderedList,
  UnorderedList,
} from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "List" });

export const Nested = meta.story({
  render: () => (
    <OrderedList aria-label="Packing instructions" start={2}>
      <ListItem>
        Pack the essentials
        <UnorderedList marginBottom="space0">
          <ListItem>Passport</ListItem>
          <ListItem>Tickets</ListItem>
        </UnorderedList>
      </ListItem>
      <ListItem>Check in</ListItem>
    </OrderedList>
  ),
});

export const Markers = meta.story({
  render: () => (
    <List as="ul" listStyleType="square">
      <ListItem>
        Delivery
        <List as="ol" listStyleType="lower-alpha">
          <ListItem>Standard</ListItem>
          <ListItem>Express</ListItem>
        </List>
      </ListItem>
      <ListItem>Collection</ListItem>
    </List>
  ),
});

export const DisplaySizes = meta.story({
  render: () => (
    <>
      {(["heading20", "heading30", "heading40", "heading50", "heading60"] as const).map(
        (variant) => (
          <OrderedDisplayList aria-label={variant} key={variant} variant={variant}>
            <OrderedDisplayListItem>
              <OrderedDisplayListHeading as="h2">Choose a plan</OrderedDisplayListHeading>Compare
              the monthly and annual prices.
            </OrderedDisplayListItem>
            <OrderedDisplayListItem>
              <OrderedDisplayListHeading>Confirm your choice</OrderedDisplayListHeading>You can
              change your plan later.
            </OrderedDisplayListItem>
          </OrderedDisplayList>
        ),
      )}
    </>
  ),
});

export const NestedSteps = meta.story({
  render: () => (
    <OrderedDisplayList>
      <OrderedDisplayListItem>
        <OrderedDisplayListHeading>Set up your account</OrderedDisplayListHeading>
        <OrderedDisplayList marginBottom="space0" variant="heading40">
          <OrderedDisplayListItem>Enter your email address.</OrderedDisplayListItem>
          <OrderedDisplayListItem>Follow the link in your email.</OrderedDisplayListItem>
        </OrderedDisplayList>
      </OrderedDisplayListItem>
      <OrderedDisplayListItem>Sign in.</OrderedDisplayListItem>
    </OrderedDisplayList>
  ),
});

export const LongList = meta.story({
  render: () => (
    <OrderedDisplayList gap="space50" variant="heading40">
      {Array.from({ length: 12 }, (_, index) => (
        <OrderedDisplayListItem key={index}>
          <OrderedDisplayListHeading color="colorTextWeak">
            Review chapter {index + 1}
          </OrderedDisplayListHeading>
          Check the references at the end of the chapter. Record any changes before you continue to
          the next chapter.
        </OrderedDisplayListItem>
      ))}
    </OrderedDisplayList>
  ),
});

export const Countdown = meta.story({
  render: () => (
    <OrderedDisplayList reversed start={5} variant="heading50">
      <OrderedDisplayListItem>Check the launch area.</OrderedDisplayListItem>
      <OrderedDisplayListItem value={2}>Start the engines.</OrderedDisplayListItem>
      <OrderedDisplayListItem>Lift off.</OrderedDisplayListItem>
    </OrderedDisplayList>
  ),
});
