import {
  DescriptionList,
  DescriptionListDetails,
  DescriptionListSet,
  DescriptionListTerm,
} from "@insert-ui/react";

export default function BasicDescriptionList() {
  return (
    <DescriptionList>
      <DescriptionListSet>
        <DescriptionListTerm>Term 1</DescriptionListTerm>
        <DescriptionListDetails>Details 1</DescriptionListDetails>
      </DescriptionListSet>
      <DescriptionListSet>
        <DescriptionListTerm>Term 2</DescriptionListTerm>
        <DescriptionListDetails>Details 2</DescriptionListDetails>
      </DescriptionListSet>
    </DescriptionList>
  );
}
