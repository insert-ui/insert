import { Anchor, Box, Switch, SwitchGroup } from "@insert-ui/react";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Switch" });

export const Default = meta.story({
  render: () => (
    <Switch name="settings" value="notifications">
      Notifications
    </Switch>
  ),
});

function Settings() {
  const [checked, setChecked] = useState(true);

  return (
    <Box display="flex" flexDirection="column" gap="space40">
      <Switch
        checked={checked}
        id="sms"
        onChange={(event) => setChecked(event.currentTarget.checked)}
      >
        SMS alerts
      </Switch>
      <Switch defaultChecked>Marketing emails</Switch>
      <Switch helpText="Activez les alertes pour continuer." i18nRequiredLabel="(requis)" required>
        Alertes
      </Switch>
      <Switch
        helpText={
          <Anchor href="https://www.twilio.com/en-us/legal/privacy">
            Read more about the program
          </Anchor>
        }
      >
        Enroll in Privacy Program
      </Switch>
      <Switch disabled>Email notifications</Switch>
      <Switch defaultChecked disabled>
        Paperless notifications
      </Switch>
      <Switch defaultChecked readOnly>
        Service alerts
      </Switch>
    </Box>
  );
}

export const States = meta.story({ render: () => <Settings /> });

export const Errors = meta.story({
  render: () => (
    <Box display="flex" flexDirection="column" gap="space40">
      <Switch hasError helpText="Turn on notifications to continue.">
        Notifications
      </Switch>
      <Switch defaultChecked hasError helpText="Turn off reminders to continue.">
        Reminders
      </Switch>
      <Switch disabled hasError>
        Marketing emails
      </Switch>
      <Switch defaultChecked disabled hasError>
        Account updates
      </Switch>
    </Box>
  ),
});

export const Groups = meta.story({
  render: () => (
    <Box display="flex" flexDirection="column" gap="space70">
      <SwitchGroup helpText="Choose how to receive updates." legend="Messages" name="messages">
        <Switch value="email">Email</Switch>
        <Switch defaultChecked value="sms">
          SMS
        </Switch>
      </SwitchGroup>
      <SwitchGroup
        errorText="Choisissez un jour."
        i18nRequiredLabel="(requis)"
        legend="Jours préférés"
        name="days"
        orientation="horizontal"
        required
      >
        <Switch value="monday">Lundi</Switch>
        <Switch value="tuesday">Mardi</Switch>
      </SwitchGroup>
      <SwitchGroup disabled legend="News" name="news" orientation="horizontal">
        <Switch>Local</Switch>
        <Switch disabled={false}>International</Switch>
      </SwitchGroup>
      <SwitchGroup
        disabled
        errorText="Verify your email to select topics."
        legend="Topics"
        name="topics"
      >
        <Switch>Product news</Switch>
        <Switch defaultChecked>Security updates</Switch>
      </SwitchGroup>
    </Box>
  ),
});

export const Custom = meta.story({
  render: () => (
    <Switch
      controlProps={{ borderColor: "colorBorderPrimary" }}
      defaultChecked
      knobProps={{ borderRadius: "borderRadius20" }}
      padding={{ base: "space20", md: "space40" }}
    >
      Product updates
    </Switch>
  ),
});
