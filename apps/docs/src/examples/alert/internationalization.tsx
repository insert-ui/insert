import { Alert, Button } from "@insert-ui/react";
import { useState } from "react";

export default function Example() {
  const [visible, setVisible] = useState(true);

  return visible ? (
    <Alert
      i18nDismissLabel="Fermer l’alerte"
      i18nWarningLabel="Avertissement"
      lang="fr"
      onDismiss={() => setVisible(false)}
      variant="warning"
    >
      C’est une alerte d’avertissement.
    </Alert>
  ) : (
    <Button lang="fr" onPress={() => setVisible(true)}>
      Afficher l’alerte
    </Button>
  );
}
