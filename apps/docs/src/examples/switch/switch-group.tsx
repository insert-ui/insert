import { Anchor, Switch, SwitchGroup, Text } from "@insert-ui/react";
import { useState } from "react";

export default function EmailSettings() {
  const [checked1, setChecked1] = useState(true);
  const [checked2, setChecked2] = useState(false);
  const [checked3, setChecked3] = useState(true);

  return (
    <SwitchGroup
      helpText={
        <Text as="span">
          To learn more about configurable settings, visit our{" "}
          <Anchor href="https://help.twilio.com/">help center</Anchor>.
        </Text>
      }
      legend={<Text as="span">Adjust your email notification settings</Text>}
      name="email-notifications"
    >
      <Switch
        checked={checked1}
        helpText={<Text as="span">Periodic sales and promotions from our partners.</Text>}
        onChange={() => {
          setChecked1(!checked1);
        }}
        value="marketing-updates"
      >
        Marketing emails
      </Switch>
      <Switch
        checked={checked2}
        helpText="Get the latest news and updates about our products."
        onChange={() => {
          setChecked2(!checked2);
        }}
        value="product-updates"
      >
        Product updates
      </Switch>
      <Switch
        checked={checked3}
        helpText="Get the latest news and updates about your account."
        onChange={() => {
          setChecked3(!checked3);
        }}
        value="account-updates"
      >
        Account updates
      </Switch>
    </SwitchGroup>
  );
}
