import { Alert, Anchor, Button } from "@insert-ui/react";
import { useState } from "react";

function focusShowButton(button: HTMLButtonElement | null) {
  button?.focus();
}

function focusDismissButton(notice: HTMLDivElement | null) {
  notice?.querySelector("button")?.focus();
}

export default function Example() {
  const [state, setState] = useState<"initial" | "dismissed" | "restored">("initial");

  return state !== "dismissed" ? (
    <Alert
      i18nDismissLabel="Dismiss alert"
      i18nNeutralLabel="Information"
      onDismiss={() => setState("dismissed")}
      ref={state === "restored" ? focusDismissButton : undefined}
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
    <Button onPress={() => setState("restored")} ref={focusShowButton}>
      Show security options notice
    </Button>
  );
}
