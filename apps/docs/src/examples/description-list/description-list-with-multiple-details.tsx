import {
  DescriptionList,
  DescriptionListDetails,
  DescriptionListSet,
  DescriptionListTerm,
} from "@insert-ui/react";

export default function DescriptionListWithMultipleDetails() {
  return (
    <DescriptionList>
      <DescriptionListSet>
        <DescriptionListTerm>Account SIDs</DescriptionListTerm>
        <DescriptionListDetails>ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx1</DescriptionListDetails>
        <DescriptionListDetails>ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx2</DescriptionListDetails>
        <DescriptionListDetails>ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx3</DescriptionListDetails>
      </DescriptionListSet>
    </DescriptionList>
  );
}
