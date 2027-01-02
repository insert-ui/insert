import { Callout, CalloutHeading, CalloutText } from "@insert-ui/react";

export default function WarningCallout() {
  return (
    <Callout i18nLabel="Warning" variant="warning">
      <CalloutHeading as="h4">Permission settings will change in 30 days.</CalloutHeading>
      <CalloutText>
        Update your permission settings now to avoid any delays or issues accessing your accounts.
      </CalloutText>
    </Callout>
  );
}
