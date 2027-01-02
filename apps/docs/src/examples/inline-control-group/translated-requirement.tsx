import { Box, InlineControlGroup } from "@insert-ui/react";

export default function TranslatedRequirement() {
  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <InlineControlGroup
        errorText="Sélectionnez une fonction pour continuer."
        helpText="Choisissez au moins une fonction."
        i18nRequiredLabel="Obligatoire"
        lang="fr"
        legend="Fonctions"
        required
      >
        <label>
          <input type="checkbox" /> Appels
        </label>
        <label>
          <input type="checkbox" /> Messages
        </label>
      </InlineControlGroup>
    </Box>
  );
}
