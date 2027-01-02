import { Disclosure, DisclosurePanel, DisclosureHeading } from "@insert-ui/react";

export default function ControllingInitialState() {
  return (
    <Disclosure defaultExpanded>
      <DisclosureHeading as="h2" variant="heading30">
        Disclosure Heading
      </DisclosureHeading>
      <DisclosurePanel>Content</DisclosurePanel>
    </Disclosure>
  );
}
