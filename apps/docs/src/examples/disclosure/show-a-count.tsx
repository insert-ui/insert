import { Disclosure, DisclosureContent, DisclosureHeading, Flex, Text } from "@insert-ui/react";

export default function ShowACount() {
  return (
    <Disclosure>
      <DisclosureHeading as="h2" variant="heading30">
        <Flex as="span" vAlignContent="center">
          Disclosure Heading
          <Text as="span" color="colorTextWeak" fontSize="fontSize50" marginLeft="space20">
            (3 new items)
          </Text>
        </Flex>
      </DisclosureHeading>
      <DisclosureContent>Content</DisclosureContent>
    </Disclosure>
  );
}
