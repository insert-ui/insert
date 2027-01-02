import { Alert } from "./index.ts";

// @ts-expect-error An error needs an error label.
<Alert i18nWarningLabel="Attention" variant="error">
  Erreur
</Alert>;

// @ts-expect-error A warning needs a warning label.
<Alert variant="warning">Attention</Alert>;

// @ts-expect-error A neutral notice needs an information label.
<Alert variant="neutral">Information</Alert>;

// @ts-expect-error The app must name the dismiss button.
<Alert i18nErrorLabel="Erreur" onDismiss={() => {}} variant="error">
  Échec
</Alert>;
