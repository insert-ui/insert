import { Switch } from "@insert-ui/react";

export default function Disabled() {
  return (
    <Switch disabled helpText="Your account must have a verified email for this feature.">
      Enable email notifications
    </Switch>
  );
}
