import {
  SummaryDetail,
  SummaryDetailHeading,
  SummaryDetailHeadingContent,
  SummaryDetailToggleButton,
  SummaryDetailContent,
  Text,
} from "@insert-ui/react";

export default function OpenByDefault() {
  return (
    <SummaryDetail defaultExpanded>
      <SummaryDetailHeading>
        <SummaryDetailToggleButton />
        <SummaryDetailHeadingContent>
          <Text as="p" fontWeight="fontWeightBold">
            Inbound call
          </Text>
          <Text as="p" fontSize="fontSize20" fontWeight="fontWeightLight">
            Jan 11, 2023
          </Text>
        </SummaryDetailHeadingContent>
      </SummaryDetailHeading>
      <SummaryDetailContent>
        <Text as="strong">Agent: </Text>
        <Text as="span">John Doe</Text>
        <Text as="span" color="colorTextWeaker" marginX="space40">
          |
        </Text>
        <Text as="strong">Duration: </Text>
        <Text as="span">3m 14s</Text>
      </SummaryDetailContent>
    </SummaryDetail>
  );
}
