import { Box, StatusBadge, Timeline, TimelineItem } from "@insert-ui/react";

export default function ShowStatusInWordsExample() {
  return (
    <Timeline>
      <TimelineItem timestamp="August 30, 2024" title="Flagged">
        <Box marginTop="space10">
          <StatusBadge variant="ProcessWarning">Warning</StatusBadge>
        </Box>
      </TimelineItem>
      <TimelineItem timestamp="August 29, 2024" title="Sent">
        <Box marginTop="space10">
          <StatusBadge variant="ProcessSuccess">Success</StatusBadge>
        </Box>
      </TimelineItem>
    </Timeline>
  );
}
