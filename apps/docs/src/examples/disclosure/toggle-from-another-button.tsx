import {
  Button,
  Disclosure,
  DisclosureContent,
  DisclosureHeading,
  Stack,
  useDisclosureState,
} from "@insert-ui/react";
import { useState } from "react";

export default function ToggleFromAnotherButton() {
  const disclosure = useDisclosureState();
  const [visible, setVisible] = useState(false);

  function toggle() {
    setVisible((current) => !current);
  }

  return (
    <Stack alignItems="flex-start" gap="space60" orientation="vertical">
      <Disclosure
        alignSelf="stretch"
        state={{ ...disclosure, toggle, visible }}
        variant="contained"
      >
        <DisclosureHeading as="h2" variant="heading20">
          Disclosure Heading
        </DisclosureHeading>
        <DisclosureContent>Disclosure content</DisclosureContent>
      </Disclosure>
      <Button
        aria-controls={disclosure.baseId}
        aria-expanded={visible}
        onPress={toggle}
        variant="primary"
      >
        Toggle Disclosure
      </Button>
    </Stack>
  );
}
