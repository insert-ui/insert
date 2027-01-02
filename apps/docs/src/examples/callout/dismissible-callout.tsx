import { Button, Callout, CalloutText } from "@insert-ui/react";
import { useState } from "react";

export default function DismissibleCallout() {
  const [visible, setVisible] = useState(true);

  if (!visible) {
    return (
      <Button onPress={() => setVisible(true)} variant="secondary">
        Show conference notice
      </Button>
    );
  }

  return (
    <Callout
      i18nDismissLabel="Dismiss conference notice"
      i18nLabel="New"
      onDismiss={() => setVisible(false)}
      variant="new"
    >
      <CalloutText>
        Changes to conference insights settings apply only to conferences created in the past 30
        days.
      </CalloutText>
    </Callout>
  );
}
