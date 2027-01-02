import { Callout, CalloutHeading, CalloutText } from "@insert-ui/react";

export default function NewCallout() {
  return (
    <Callout i18nLabel="New" variant="new">
      <CalloutHeading as="h4">Early access to AI features</CalloutHeading>
      <CalloutText>
        You have early access to deliverability scores, Intelligent Discovery Assistant, and
        intelligent alerts. Try out these new features, and get personalized alerts and
        recommendations for your account.
      </CalloutText>
    </Callout>
  );
}
