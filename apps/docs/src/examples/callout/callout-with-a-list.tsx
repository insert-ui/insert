import { Callout, CalloutHeading, CalloutList, CalloutListItem } from "@insert-ui/react";

export default function CalloutWithAList() {
  return (
    <Callout i18nLabel="Warning" variant="warning">
      <CalloutHeading as="h4">Make sure to check for personal data, such as:</CalloutHeading>
      <CalloutList as="ul">
        <CalloutListItem>Name</CalloutListItem>
        <CalloutListItem>Email</CalloutListItem>
        <CalloutListItem>Phone number</CalloutListItem>
      </CalloutList>
    </Callout>
  );
}
