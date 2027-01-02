import { Anchor, Switch } from "@insert-ui/react";

export default function WithHelpText() {
  return (
    <Switch
      helpText={
        <Anchor
          href="https://www.twilio.com/en-us/legal/privacy"
          i18nExternalLinkLabel="External link"
          showExternal
        >
          Read more about the program
        </Anchor>
      }
      value="privacy-program-enrollment"
    >
      Enroll in Privacy Program
    </Switch>
  );
}
