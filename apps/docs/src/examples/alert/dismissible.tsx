import { Alert, Anchor, Button } from "@insert-ui/react";
import { useState } from "react";

export default function Example() {
  const [visible, setVisible] = useState(true);

  return visible ? (
    <Alert
      i18nDismissLabel="Dismiss alert"
      i18nNeutralLabel="Information"
      onDismiss={() => setVisible(false)}
      variant="neutral"
    >
      We’ve enabled new security options for your account.{" "}
      <Anchor
        _focus={{ boxShadow: "shadowBorder", outline: "2px solid currentColor" }}
        href="#dismissible"
      >
        Learn more
      </Anchor>
    </Alert>
  ) : (
    <Button onPress={() => setVisible(true)}>Show security options notice</Button>
  );
}
