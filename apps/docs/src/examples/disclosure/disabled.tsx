import { Disclosure, DisclosurePanel, DisclosureHeading } from "@insert-ui/react";

export default function Disabled() {
  return (
    <Disclosure defaultExpanded>
      <DisclosureHeading as="h2" isDisabled variant="heading30">
        Disclosure Heading
      </DisclosureHeading>
      <DisclosurePanel>Content</DisclosurePanel>
    </Disclosure>
  );
}
