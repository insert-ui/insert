import { Alert, Anchor } from "@insert-ui/react";

export default function Example() {
  return (
    <Alert i18nNeutralLabel="Information" variant="neutral">
      <strong>Set up your contact preferences.</strong> You can now set up your contact preferences
      on your dashboard.{" "}
      <Anchor
        _focus={{ boxShadow: "shadowBorder", outline: "2px solid currentColor" }}
        href="#neutral"
      >
        Go to contact preferences
      </Anchor>
    </Alert>
  );
}
