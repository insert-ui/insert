import { useState } from "react";
import { Button, Disclosure, DisclosurePanel, DisclosureHeading, Stack } from "@insert-ui/react";

export default function ToggleFromAnotherButton() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Stack alignItems="flex-start" gap="space60" orientation="vertical">
      <Disclosure
        alignSelf="stretch"
        isExpanded={expanded}
        onExpandedChange={setExpanded}
        variant="contained"
      >
        <DisclosureHeading as="h2" variant="heading20">
          Disclosure Heading
        </DisclosureHeading>
        <DisclosurePanel>Disclosure content</DisclosurePanel>
      </Disclosure>
      <Button aria-expanded={expanded} onPress={() => setExpanded(!expanded)} variant="primary">
        Toggle Disclosure
      </Button>
    </Stack>
  );
}
