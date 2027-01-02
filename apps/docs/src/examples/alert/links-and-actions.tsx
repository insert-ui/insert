import { Alert, Anchor, Button, Stack, Text } from "@insert-ui/react";

export default function Example() {
  return (
    <Stack gap="space40" orientation="vertical">
      <Text as="strong">Do link to an explanation.</Text>
      <Alert i18nNeutralLabel="Information" variant="neutral">
        A call to action.{" "}
        <Anchor
          _focus={{ boxShadow: "shadowBorder", outline: "2px solid currentColor" }}
          href="#composition"
        >
          Learn more
        </Anchor>
      </Alert>
      <Text as="strong">Don’t use a button to navigate.</Text>
      <Alert i18nNeutralLabel="Information" variant="neutral">
        A call to action.{" "}
        <Button
          onPress={() => {
            window.location.hash = "composition";
          }}
          size="small"
          variant="primary"
        >
          Learn more
        </Button>
      </Alert>
    </Stack>
  );
}
