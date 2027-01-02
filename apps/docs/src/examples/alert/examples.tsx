import { Alert, Anchor, Button, Stack } from "@insert-ui/react";
import { useState } from "react";

export default function Example() {
  const [visible, setVisible] = useState(true);

  return (
    <Stack gap="space30" orientation="vertical">
      <Alert i18nNeutralLabel="Information" variant="neutral">
        <strong>Set up your contact preferences.</strong> You can now set up your contact
        preferences on your dashboard.{" "}
        <Anchor
          _focus={{ boxShadow: "shadowBorder", outline: "2px solid currentColor" }}
          href="#neutral"
        >
          Go to contact preferences
        </Anchor>
      </Alert>
      <Alert i18nWarningLabel="Warning" variant="warning">
        <strong>Some information on this page may be out of date.</strong> This page was last
        updated at 9:00 a.m. PST. We’re investigating the issue.
      </Alert>
      <Alert i18nErrorLabel="Error" variant="error">
        <strong>Update your billing information or we’ll suspend your account on March 2.</strong>{" "}
        We couldn’t renew your subscription with the information we have.{" "}
        <Anchor
          _focus={{ boxShadow: "shadowBorder", outline: "2px solid currentColor" }}
          href="#error"
        >
          Update billing information
        </Anchor>
      </Alert>
      {visible ? (
        <Alert
          i18nDismissLabel="Dismiss alert"
          i18nNeutralLabel="Information"
          onDismiss={() => setVisible(false)}
          variant="neutral"
        >
          <strong>Set up your contact preferences.</strong> You can now set up your contact
          preferences on your dashboard.{" "}
          <Anchor
            _focus={{ boxShadow: "shadowBorder", outline: "2px solid currentColor" }}
            href="#neutral"
          >
            Go to contact preferences
          </Anchor>
        </Alert>
      ) : (
        <Button onPress={() => setVisible(true)}>Show contact preferences notice</Button>
      )}
    </Stack>
  );
}
