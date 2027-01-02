import { Switch } from "@insert-ui/react";

export default function DisabledOn() {
  return (
    <Switch checked disabled helpText="Your account must have a verified email for this feature.">
      Enroll in paperless notifications
    </Switch>
  );
}
