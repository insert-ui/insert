import {
  Anchor,
  Heading,
  OrderedDisplayList,
  OrderedDisplayListHeading,
  OrderedDisplayListItem,
  Stack,
} from "@insert-ui/react";

export default function Example() {
  return (
    <div>
      <Heading as="h4" variant="heading30">
        Getting started with unified profiles
      </Heading>

      <OrderedDisplayList variant="heading40">
        <OrderedDisplayListItem>
          <OrderedDisplayListHeading as="div">
            Set up your Segment Unify space
          </OrderedDisplayListHeading>
          <Stack gap="space40" orientation="vertical">
            <div>
              To get started, let&apos;s set up your Segment Unify space. We&apos;ll take you to
              Segment to do this.
            </div>
            <Anchor href="https://segment.com" i18nExternalLinkLabel="(external link)" showExternal>
              Continue setup in Segment
            </Anchor>
          </Stack>
        </OrderedDisplayListItem>
        <OrderedDisplayListItem>
          <OrderedDisplayListHeading as="div">
            Confirm your identifier settings
          </OrderedDisplayListHeading>
          <Stack gap="space40" orientation="vertical">
            <div>
              Segment uses identifiers to look up customer profiles. Give your identifiers display
              names, and select the identifiers to use for automatic profile search.
            </div>
            <Anchor href="https://segment.com" i18nExternalLinkLabel="(external link)" showExternal>
              Continue setup in Segment
            </Anchor>
          </Stack>
        </OrderedDisplayListItem>
        <OrderedDisplayListItem>
          <OrderedDisplayListHeading as="div">Choose your traits</OrderedDisplayListHeading>
          <Stack gap="space40" orientation="vertical">
            <span>
              Customer profiles on your Segment Unify space may include a large number of traits.
              Choose the traits you want to make available to Flex agents and give them display
              names.
            </span>
            <Anchor href="https://segment.com" i18nExternalLinkLabel="(external link)" showExternal>
              Continue setup in Segment
            </Anchor>
          </Stack>
        </OrderedDisplayListItem>
      </OrderedDisplayList>
    </div>
  );
}
