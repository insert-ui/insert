import { Switch } from "@insert-ui/react";

export default function Required() {
  return (
    <Switch i18nRequiredLabel="Required" required value="newsletter-updates">
      Opt into newsletter updates to continue
    </Switch>
  );
}
