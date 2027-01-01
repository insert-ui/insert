import {
  DescriptionList,
  DescriptionListDetails,
  DescriptionListSet,
  DescriptionListTerm,
} from "@insert-ui/react";

export default function DescriptionListWithEmptyState() {
  return (
    <DescriptionList>
      <DescriptionListSet>
        <DescriptionListTerm>Name</DescriptionListTerm>
        <DescriptionListDetails>Ramon Hughes</DescriptionListDetails>
      </DescriptionListSet>
      <DescriptionListSet>
        <DescriptionListTerm>Phone number</DescriptionListTerm>
        <DescriptionListDetails>-</DescriptionListDetails>
      </DescriptionListSet>
      <DescriptionListSet>
        <DescriptionListTerm>Email address</DescriptionListTerm>
        <DescriptionListDetails>ramonhughes@abc.com</DescriptionListDetails>
      </DescriptionListSet>
    </DescriptionList>
  );
}
