import { Box, Text, Timeline, TimelineItem } from "@insert-ui/react";

export default function ShowStatusInWordsExample() {
  return (
    <Timeline>
      <TimelineItem timestamp="August 30, 2024" title="Flagged">
        <Box marginTop="space10">
          <Text
            as="span"
            color="colorTextWarningStrong"
            fontSize="fontSize20"
            fontWeight="fontWeightSemibold"
          >
            Warning
          </Text>
        </Box>
      </TimelineItem>
      <TimelineItem timestamp="August 29, 2024" title="Sent">
        <Box marginTop="space10">
          <Text
            as="span"
            color="colorTextSuccess"
            fontSize="fontSize20"
            fontWeight="fontWeightSemibold"
          >
            Success
          </Text>
        </Box>
      </TimelineItem>
    </Timeline>
  );
}
