import { Alert, Button } from "@insert-ui/react";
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
      i18nDismissLabel="Fermer l’alerte"
      i18nWarningLabel="Avertissement"
      lang="fr"
      onDismiss={() => setState("dismissed")}
      ref={state === "restored" ? focusDismissButton : undefined}
      variant="warning"
    >
      C’est une alerte d’avertissement.
    </Alert>
  ) : (
    <Button lang="fr" onPress={() => setState("restored")} ref={focusShowButton}>
      Afficher l’alerte
    </Button>
  );
}
