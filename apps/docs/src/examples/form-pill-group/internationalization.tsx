import { FormPill, FormPillGroup, useFormPillState } from "@insert-ui/react";

export default function InternationalizationExample() {
  const pillState = useFormPillState();

  return (
    <form>
      <FormPillGroup
        {...pillState}
        aria-label="Vos sports préférés"
        i18nKeyboardControls="Utilisez les flèches gauche et droite pour parcourir les sports."
        lang="fr"
      >
        <FormPill {...pillState} i18nErrorLabel="(Erreur)" variant="error">
          Le tennis
        </FormPill>
        <FormPill {...pillState}>Le football américain</FormPill>
        <FormPill {...pillState} i18nErrorLabel="(Erreur)" variant="error">
          Le ski
        </FormPill>
        <FormPill {...pillState}>Le football</FormPill>
      </FormPillGroup>
    </form>
  );
}
