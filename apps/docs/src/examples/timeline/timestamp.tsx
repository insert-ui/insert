import { Box, Text, Timeline, TimelineItem } from "@insert-ui/react";

export default function TimestampExample() {
  return (
    <Timeline>
      <TimelineItem timestamp="August 10, 2024 | 12:38:00 pm" title="Flagged on Verizon">
        <Box marginTop="space20">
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
      <TimelineItem timestamp="August 10, 2024 | 12:38:02 pm" title="Unflagged on AT&T">
        <Box marginTop="space20">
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
      <TimelineItem timestamp="August 10, 2024 | 12:38:03 pm" title="Flagged on AT&T">
        <Box marginTop="space20">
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
    </Timeline>
  );
}
