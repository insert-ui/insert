import {
  SummaryDetail,
  SummaryDetailHeading,
  SummaryDetailHeadingContent,
  SummaryDetailToggleButton,
  SummaryDetailContent,
  Text,
  Anchor,
  Stack,
} from "@insert-ui/react";

export default function BasicUsage() {
  return (
    <Stack gap="space40" orientation="vertical">
      <SummaryDetail>
        <SummaryDetailHeading>
          <SummaryDetailToggleButton aria-label="Inbound call details" />
          <SummaryDetailHeadingContent>
            <Text as="p" fontWeight="fontWeightBold">
              Inbound call
            </Text>
            <Text as="p" fontSize="fontSize20" fontWeight="fontWeightLight">
              Jan 11, 2023
              <Anchor href="#basic-usage-transcript" marginLeft="space30">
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
        <Text as="p" id="basic-usage-transcript">
          John Doe: How can I help you?
        </Text>
      </details>
    </Stack>
  );
}
