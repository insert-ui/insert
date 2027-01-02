import { Callout, CalloutHeading, CalloutText } from "@insert-ui/react";

export default function ErrorCallout() {
  return (
    <Callout i18nLabel="Error" variant="error">
      <CalloutHeading as="h4">Missing values</CalloutHeading>
      <CalloutText>Please fill out the “Street address” field.</CalloutText>
    </Callout>
  );
}
