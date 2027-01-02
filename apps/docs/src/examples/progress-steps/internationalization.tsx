import {
  ProgressStepComplete,
  ProgressStepCurrent,
  ProgressStepError,
  ProgressStepIncomplete,
  ProgressSteps,
} from "@insert-ui/react";

export default function InternationalizationExample() {
  return (
    <ProgressSteps lang="fr">
      <ProgressStepComplete as="div" i18nCompleteLabel="Complété">
        S&apos;inscrire
      </ProgressStepComplete>
      <ProgressStepError as="div" i18nErrorLabel="Erreur">
        Email validé
      </ProgressStepError>
      <ProgressStepCurrent as="div" i18nCurrentLabel="Actuelle">
        Complétez votre profil
      </ProgressStepCurrent>
      <ProgressStepIncomplete as="div" i18nIncompleteLabel="Incomplet">
        Ajouter des amis
      </ProgressStepIncomplete>
    </ProgressSteps>
  );
}
