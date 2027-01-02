import { Button, Callout, CalloutText } from "@insert-ui/react";
import { useState } from "react";

function focusShowButton(button: HTMLButtonElement | null) {
  button?.focus();
}

function focusDismissButton(notice: HTMLDivElement | null) {
  notice?.querySelector("button")?.focus();
}

export default function DismissibleCallout() {
  const [state, setState] = useState<"initial" | "dismissed" | "restored">("initial");

  if (state === "dismissed") {
    return (
      <Button onPress={() => setState("restored")} ref={focusShowButton} variant="secondary">
        Show conference notice
      </Button>
    );
  }

  return (
    <Callout
      i18nDismissLabel="Dismiss conference notice"
      i18nLabel="New"
      onDismiss={() => setState("dismissed")}
      ref={state === "restored" ? focusDismissButton : undefined}
      variant="new"
    >
      <CalloutText>
        Changes to conference insights settings apply only to conferences created in the past 30
        days.
      </CalloutText>
    </Callout>
  );
}
