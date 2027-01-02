import { Callout, CalloutHeading, CalloutText } from "@insert-ui/react";

export default function SuccessCallout() {
  return (
    <Callout i18nLabel="Success" variant="success">
      <CalloutHeading as="h4">Recommended action</CalloutHeading>
      <CalloutText>
        Make sure you have permission first. Only send messages to mobile users who have provided
        consent (opted-in) to receive messages from you.
      </CalloutText>
    </Callout>
  );
}
