import {
  SummaryDetail,
  SummaryDetailContent,
  SummaryDetailHeading,
  SummaryDetailHeadingContent,
  SummaryDetailToggleButton,
  Text,
} from "@insert-ui/react";

export default function SummaryDetailExample() {
  return (
    <SummaryDetail>
      <SummaryDetailHeading>
        <SummaryDetailToggleButton />
        <SummaryDetailHeadingContent>Inbound call</SummaryDetailHeadingContent>
      </SummaryDetailHeading>
      <SummaryDetailContent>
        <Text as="p">This is the content of the summary detail.</Text>
      </SummaryDetailContent>
    </SummaryDetail>
  );
}
