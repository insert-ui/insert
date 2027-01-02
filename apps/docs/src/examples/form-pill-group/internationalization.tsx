import { FormPill, FormPillGroup } from "@insert-ui/react";

export default function InternationalizationExample() {
  return (
    <form>
      <FormPillGroup
        aria-label="Vos sports préférés"
        i18nKeyboardControls="Utilisez les flèches gauche et droite pour parcourir les sports."
        lang="fr"
      >
        <FormPill i18nErrorLabel="(Erreur)" id="Le tennis" textValue="Le tennis" variant="error">
          Le tennis
        </FormPill>
        <FormPill id="Le football américain">Le football américain</FormPill>
        <FormPill i18nErrorLabel="(Erreur)" id="Le ski" textValue="Le ski" variant="error">
          Le ski
        </FormPill>
        <FormPill id="Le football">Le football</FormPill>
      </FormPillGroup>
    </form>
  );
}
