import { Checkbox, CheckboxGroup } from "@insert-ui/react";

export default function Internationalization() {
  return (
    <CheckboxGroup
      i18nRequiredLabel="(requis)"
      lang="fr"
      legend="Jours préférés"
      name="days"
      required
    >
      <Checkbox value="monday">lundi</Checkbox>
      <Checkbox value="tuesday">mardi</Checkbox>
      <Checkbox value="wednesday">mercredi</Checkbox>
      <Checkbox value="thursday">jeudi</Checkbox>
      <Checkbox value="friday">vendredi</Checkbox>
    </CheckboxGroup>
  );
}
