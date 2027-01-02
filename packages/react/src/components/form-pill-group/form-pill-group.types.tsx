import { FormPill, FormPillGroup, type FormPillStateReturn } from "./index.ts";

declare const state: FormPillStateReturn;

// @ts-expect-error The app must explain the available keys.
<FormPillGroup {...state} aria-label="Produits">
  {" "}
</FormPillGroup>;

// @ts-expect-error Instructions do not name the group.
<FormPillGroup {...state} i18nKeyboardControls="Utilisez les flèches.">
  {" "}
</FormPillGroup>;

// @ts-expect-error The app must translate the error prefix.
<FormPill {...state} variant="error">
  Vidéo
</FormPill>;
