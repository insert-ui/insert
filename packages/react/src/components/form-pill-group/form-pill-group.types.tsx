import { createRef } from "react";
import { FormPill, FormPillGroup } from "./index.ts";

const pill = (
  <FormPill id={1} ref={createRef<HTMLDivElement>()}>
    Vidéo
  </FormPill>
);

<FormPillGroup
  aria-label="Produits"
  i18nKeyboardControls="Flèches"
  ref={createRef<HTMLDivElement>()}
>
  {pill}
</FormPillGroup>;

// @ts-expect-error The app supplies keyboard instructions.
<FormPillGroup aria-label="Produits">{pill}</FormPillGroup>;

// @ts-expect-error The group needs a name.
<FormPillGroup i18nKeyboardControls="Flèches">{pill}</FormPillGroup>;

// @ts-expect-error The app translates the error prefix.
<FormPill variant="error">Vidéo</FormPill>;

// @ts-expect-error Options render divs.
<FormPill ref={createRef<HTMLButtonElement>()}>Vidéo</FormPill>;

<FormPill href="#video" ref={createRef<HTMLAnchorElement>()}>
  Vidéo
</FormPill>;

// @ts-expect-error Linked items render anchors.
<FormPill href="#video" ref={createRef<HTMLDivElement>()}>
  Vidéo
</FormPill>;

<FormPillGroup
  aria-label="Sports"
  i18nKeyboardControls="Flèches"
  // @ts-expect-error The listbox renders a div.
  ref={createRef<HTMLUListElement>()}
>
  {pill}
</FormPillGroup>;
