import { Switch, SwitchGroup } from "@insert-ui/react";

export default function Internationalization() {
  return (
    <SwitchGroup
      i18nRequiredLabel="(requis)"
      legend="Jours préférés"
      name="days"
      orientation="horizontal"
      required
    >
      <Switch value="monday">Lundi</Switch>
      <Switch value="tuesday">Mardi</Switch>
      <Switch value="wednesday">Mercredi</Switch>
      <Switch value="thursday">Jeudi</Switch>
      <Switch value="friday">Vendredi</Switch>
    </SwitchGroup>
  );
}
