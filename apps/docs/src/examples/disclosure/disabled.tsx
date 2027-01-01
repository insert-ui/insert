import { Disclosure, DisclosureContent, DisclosureHeading } from "@insert-ui/react";

export default function Disabled() {
  return (
    <Disclosure visible>
      <DisclosureHeading as="h2" disabled variant="heading30">
        Disclosure Heading
      </DisclosureHeading>
      <DisclosureContent>Content</DisclosureContent>
    </Disclosure>
  );
}
