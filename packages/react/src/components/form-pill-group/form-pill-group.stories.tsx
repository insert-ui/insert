import { FormPill, FormPillGroup } from "@insert-ui/react";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Form Pill Group" });

function Products({ action = false, large = false }: { action?: boolean; large?: boolean }) {
  const [products, setProducts] = useState(["Voice", "Video", "Verify", "Usage"]);
  const [filter, setFilter] = useState("");

  return (
    <>
      <FormPillGroup
        aria-label="Products"
        defaultSelectedKeys={action ? [] : ["Video", "Usage"]}
        i18nKeyboardControls={
          action
            ? "Press Enter to open a filter."
            : "Use arrows to move, Space to select and Delete to remove."
        }
        selectionMode={action ? "none" : "multiple"}
        size={large ? "large" : "default"}
      >
        {products.map((name) => (
          <FormPill
            i18nErrorLabel="Error"
            id={name}
            key={name}
            onAction={action ? () => setFilter(name) : undefined}
            onDismiss={
              action ? undefined : () => setProducts(products.filter((value) => value !== name))
            }
            variant={name === "Verify" || name === "Usage" ? "error" : "default"}
          >
            {name}
          </FormPill>
        ))}
      </FormPillGroup>
      {filter && (
        <label>
          {filter} filter
          <input key={filter} />
        </label>
      )}
    </>
  );
}

export const SelectAndRemove = meta.story({ render: () => <Products /> });

export const Large = meta.story({ render: () => <Products large /> });

export const FilterAction = meta.story({ render: () => <Products action /> });

function Sports() {
  const [tennis, setTennis] = useState(true);

  return (
    <FormPillGroup
      aria-label="Vos sports préférés"
      defaultSelectedKeys={["ski"]}
      display="inline-flex"
      i18nKeyboardControls="Utilisez les flèches. Appuyez sur Supprimer pour retirer le tennis."
      lang="fr"
      selectionMode="multiple"
    >
      {tennis && (
        <FormPill i18nErrorLabel="Erreur" onDismiss={() => setTennis(false)} variant="error">
          Le tennis
        </FormPill>
      )}
      <FormPill isDisabled>Le football américain</FormPill>
      <FormPill id="ski">Le ski</FormPill>
      <FormPill>Le football</FormPill>
    </FormPillGroup>
  );
}

export const Translated = meta.story({ render: () => <Sports /> });

function Custom() {
  return (
    <FormPillGroup
      aria-label="Products"
      element="PRODUCTS"
      gap={["space30", "space40"]}
      i18nKeyboardControls="Use the arrow keys to move."
      maxWidth="size30"
    >
      <FormPill backgroundColor="colorBackgroundNew" element="VOICE">
        Voice
      </FormPill>
      <FormPill i18nErrorLabel="Error" isDisabled variant="error">
        Video
      </FormPill>
      <FormPill>Engagement Intelligence Platform</FormPill>
      <FormPill hidden>Verify</FormPill>
    </FormPillGroup>
  );
}

export const Customization = meta.story({ render: () => <Custom /> });
