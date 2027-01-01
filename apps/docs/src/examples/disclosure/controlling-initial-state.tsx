import { Disclosure, DisclosureContent, DisclosureHeading } from "@insert-ui/react";

export default function ControllingInitialState() {
  return (
    <Disclosure visible>
      <DisclosureHeading as="h2" variant="heading30">
        Disclosure Heading
      </DisclosureHeading>
      <DisclosureContent>Content</DisclosureContent>
    </Disclosure>
  );
}
