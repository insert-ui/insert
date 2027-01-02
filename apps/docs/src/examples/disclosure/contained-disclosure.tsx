import { Disclosure, DisclosurePanel, DisclosureHeading, Stack } from "@insert-ui/react";

export default function ContainedDisclosure() {
  return (
    <Stack gap="space70" orientation="vertical">
      <Disclosure variant="contained">
        <DisclosureHeading as="h2" variant="heading10">
          Disclosure Heading
        </DisclosureHeading>
        <DisclosurePanel>Content</DisclosurePanel>
      </Disclosure>
      <Disclosure variant="contained">
        <DisclosureHeading as="h2" variant="heading20">
          Disclosure Heading
        </DisclosureHeading>
        <DisclosurePanel>Content</DisclosurePanel>
      </Disclosure>
      <Disclosure variant="contained">
        <DisclosureHeading as="h2" variant="heading30">
          Disclosure Heading
        </DisclosureHeading>
        <DisclosurePanel>Content</DisclosurePanel>
      </Disclosure>
      <Disclosure variant="contained">
        <DisclosureHeading as="h2" variant="heading40">
          Disclosure Heading
        </DisclosureHeading>
        <DisclosurePanel>Content</DisclosurePanel>
      </Disclosure>
      <Disclosure variant="contained">
        <DisclosureHeading as="h2" variant="heading50">
          Disclosure Heading
        </DisclosureHeading>
        <DisclosurePanel>Content</DisclosurePanel>
      </Disclosure>
      <Disclosure variant="contained">
        <DisclosureHeading as="h2" variant="heading60">
          Disclosure Heading
        </DisclosureHeading>
        <DisclosurePanel>Content</DisclosurePanel>
      </Disclosure>
    </Stack>
  );
}
