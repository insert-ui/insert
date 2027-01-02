import { Box, Checkbox, InlineControlGroup } from "@insert-ui/react";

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
        <Checkbox>Appels</Checkbox>
        <Checkbox>Messages</Checkbox>
      </InlineControlGroup>
    </Box>
  );
}
