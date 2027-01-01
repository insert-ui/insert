import {
  Button,
  Disclosure,
  DisclosureContent,
  DisclosureHeading,
  Stack,
  useDisclosureState,
} from "@insert-ui/react";

export default function ToggleFromAnotherButton() {
  const disclosure = useDisclosureState({ animated: true });

  return (
    <Stack alignItems="flex-start" gap="space60" orientation="vertical">
      <Disclosure alignSelf="stretch" state={disclosure} variant="contained">
        <DisclosureHeading as="h2" variant="heading20">
          Disclosure Heading
        </DisclosureHeading>
        <DisclosureContent>Disclosure content</DisclosureContent>
      </Disclosure>
      <Button
        aria-controls={disclosure.baseId}
        aria-expanded={disclosure.visible}
        onPress={disclosure.toggle}
        variant="primary"
      >
        Toggle Disclosure
      </Button>
    </Stack>
  );
}
