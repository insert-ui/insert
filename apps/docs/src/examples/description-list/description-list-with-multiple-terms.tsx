import {
  DescriptionList,
  DescriptionListDetails,
  DescriptionListSet,
  DescriptionListTerm,
} from "@insert-ui/react";

export default function DescriptionListWithMultipleTerms() {
  return (
    <DescriptionList>
      <DescriptionListSet>
        <DescriptionListTerm>Service 123</DescriptionListTerm>
        <DescriptionListTerm>Default Service</DescriptionListTerm>
        <DescriptionListDetails>ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx1</DescriptionListDetails>
      </DescriptionListSet>
    </DescriptionList>
  );
}
