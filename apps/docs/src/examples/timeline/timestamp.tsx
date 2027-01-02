import { Box, StatusBadge, Timeline, TimelineItem } from "@insert-ui/react";

export default function TimestampExample() {
  return (
    <Timeline>
      <TimelineItem timestamp="August 10, 2024 | 12:38:00 pm" title="Flagged on Verizon">
        <Box marginTop="space20">
          <StatusBadge variant="ProcessWarning">Warning</StatusBadge>
        </Box>
      </TimelineItem>
      <TimelineItem timestamp="August 10, 2024 | 12:38:02 pm" title="Unflagged on AT&T">
        <Box marginTop="space20">
          <StatusBadge variant="ProcessSuccess">Success</StatusBadge>
        </Box>
      </TimelineItem>
      <TimelineItem timestamp="August 10, 2024 | 12:38:03 pm" title="Flagged on AT&T">
        <Box marginTop="space20">
          <StatusBadge variant="ProcessWarning">Warning</StatusBadge>
        </Box>
      </TimelineItem>
    </Timeline>
  );
}
