import { createRef } from "react";
import {
  Combobox,
  ComboboxInput,
  ComboboxListbox,
  ComboboxListboxOption,
  ComboboxPopover,
} from "./index.ts";

<Combobox
  aria-label="Produit"
  defaultItems={[{ id: 1, name: "Vidéo" }]}
  ref={createRef<HTMLDivElement>()}
>
  <ComboboxInput ref={createRef<HTMLInputElement>()} />
  <ComboboxPopover offset={10} ref={createRef<HTMLElement>()}>
    <ComboboxListbox items={[{ id: 1, name: "Vidéo" }]} ref={createRef<HTMLDivElement>()}>
      {(item) => (
        <ComboboxListboxOption id={item.id} ref={createRef<HTMLDivElement>()}>
          {item.name}
        </ComboboxListboxOption>
      )}
    </ComboboxListbox>
  </ComboboxPopover>
</Combobox>;

// @ts-expect-error The app supplies the name of the selected items.
<ComboboxInput pills={{ i18nKeyboardControls: "Supprimer" }} />;

// @ts-expect-error The app supplies keyboard instructions.
<ComboboxInput pills={{ i18nSelectedItemsLabel: "Produits" }} />;

// @ts-expect-error Multiple selection requires an array of keys.
<Combobox aria-label="Produits" selectionMode="multiple" value="Vidéo" />;

// @ts-expect-error The input ref points to the native input.
<ComboboxInput ref={createRef<HTMLButtonElement>()} />;
