import { Switch, SwitchGroup } from "@insert-ui/react";

export default function Usage() {
  return (
    <SwitchGroup
      disabled
      i18nRequiredLabel="Required"
      legend="This is the legend text"
      name="bar"
      required
    >
      <Switch helpText="This is some help text." value="1">
        First
      </Switch>
      <Switch helpText="This is some help text." value="2">
        Second
      </Switch>
      <Switch helpText="This is some help text." value="3">
        Third
      </Switch>
    </SwitchGroup>
  );
}
