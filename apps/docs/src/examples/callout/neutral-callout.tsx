import { Callout, CalloutHeading, CalloutText } from "@insert-ui/react";

export default function NeutralCallout() {
  return (
    <Callout i18nLabel="Information" variant="neutral">
      <CalloutHeading as="h4">Finding your category ID</CalloutHeading>
      <CalloutText>
        On your dashboard, look for the relevant “Category ID”. It will contain up to five
        alphanumeric characters.
      </CalloutText>
    </Callout>
  );
}
