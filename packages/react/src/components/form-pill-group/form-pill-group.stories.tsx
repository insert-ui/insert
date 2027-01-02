import { FormPill, FormPillGroup, useFormPillState } from "@insert-ui/react";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Form Pill Group" });

function Products({ large = false, tree = false }: { large?: boolean; tree?: boolean }) {
  const state = useFormPillState();
  const [products, setProducts] = useState(["Voice", "Video", "Verify", "Usage"]);
  const [selected, setSelected] = useState(["Video", "Usage"]);

  return (
    <FormPillGroup
      {...state}
      aria-label="Products"
      i18nKeyboardControls="Use the arrow keys to move. Press Enter to toggle selection or Delete to remove."
      size={large ? "large" : "default"}
      variant={tree ? "tree" : "listbox"}
    >
      {products.map((name) => (
        <FormPill
          {...state}
          i18nErrorLabel="Error"
          key={name}
          onDismiss={() => setProducts(products.filter((value) => value !== name))}
          onSelect={() =>
            setSelected(
              selected.includes(name)
                ? selected.filter((value) => value !== name)
                : [...selected, name],
            )
          }
          selected={selected.includes(name)}
          variant={name === "Verify" || name === "Usage" ? "error" : "default"}
        >
          {name}
        </FormPill>
      ))}
    </FormPillGroup>
  );
}

export const SelectAndRemove = meta.story({ render: () => <Products /> });

export const Large = meta.story({ render: () => <Products large /> });

export const Tree = meta.story({ render: () => <Products tree /> });

function Sports() {
  const state = useFormPillState();
  const [tennis, setTennis] = useState(true);

  return (
    <FormPillGroup
      {...state}
      aria-label="Vos sports préférés"
      display="inline-flex"
      i18nKeyboardControls="Utilisez les flèches. Appuyez sur Supprimer pour retirer le tennis."
      lang="fr"
    >
      {tennis && (
        <FormPill
          {...state}
          i18nErrorLabel="Erreur"
          onDismiss={() => setTennis(false)}
          variant="error"
        >
          Le tennis
        </FormPill>
      )}
      <FormPill {...state} disabled>
        Le football américain
      </FormPill>
      <FormPill {...state} selected>
        Le ski
      </FormPill>
      <FormPill {...state}>Le football</FormPill>
    </FormPillGroup>
  );
}

export const Translated = meta.story({ render: () => <Sports /> });

function Custom() {
  const state = useFormPillState();

  return (
    <FormPillGroup
      {...state}
      aria-label="Products"
      element="PRODUCTS"
      gap={["space30", "space40"]}
      i18nKeyboardControls="Use the arrow keys to move."
      maxWidth="size30"
    >
      <FormPill {...state} backgroundColor="colorBackgroundNew" element="VOICE">
        Voice
      </FormPill>
      <FormPill {...state} disabled i18nErrorLabel="Error" variant="error">
        Video
      </FormPill>
      <FormPill {...state}>Engagement Intelligence Platform</FormPill>
      <FormPill {...state} hidden>
        Verify
      </FormPill>
    </FormPillGroup>
  );
}

export const Customization = meta.story({ render: () => <Custom /> });
