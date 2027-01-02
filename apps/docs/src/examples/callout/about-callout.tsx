import { Callout, CalloutHeading, CalloutText } from "@insert-ui/react";

export default function AboutCallout() {
  return (
    <Callout i18nLabel="Information" variant="neutral">
      <CalloutHeading as="h3">Heads up!</CalloutHeading>
      <CalloutText>This is some information you need to know.</CalloutText>
    </Callout>
  );
}
