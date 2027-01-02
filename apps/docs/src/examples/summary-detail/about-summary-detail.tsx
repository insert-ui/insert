import {
  SummaryDetail,
  SummaryDetailHeading,
  SummaryDetailHeadingContent,
  SummaryDetailToggleButton,
  SummaryDetailContent,
  Text,
  Anchor,
  Stack,
  Heading,
} from "@insert-ui/react";

export default function InboundCall() {
  return (
    <Stack gap="space40" orientation="vertical">
      <SummaryDetail>
        <SummaryDetailHeading>
          <SummaryDetailToggleButton aria-label="Inbound call details" />
          <SummaryDetailHeadingContent>
            <Heading as="h3" marginBottom="space0" variant="heading50">
              Inbound call
            </Heading>
            <Text as="p" fontSize="fontSize20" fontWeight="fontWeightLight">
              Jan 11, 2023
              <Anchor href="#about-summary-detail-transcript" marginLeft="space30">
                View transcript
              </Anchor>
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
      <details>
        <summary>Call transcript</summary>
        <Text as="p" id="about-summary-detail-transcript">
          John Doe: How can I help you?
        </Text>
      </details>
    </Stack>
  );
}
