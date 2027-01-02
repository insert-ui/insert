import { Box, Paragraph, Text, Timeline, TimelineItem } from "@insert-ui/react";

export default function TimelineExample() {
  return (
    <Timeline>
      <TimelineItem timestamp="From March 6 - April 6, 2024" title="$0" />
      <TimelineItem timestamp="From April 6 - April 30, 2024" title="$80" />
      <TimelineItem timestamp="From April 6 - April 30, 2024" title="$199">
        <Box display="flex" flexDirection="column" marginTop="space20" rowGap="space30">
          <Text as="span" color="colorText" fontSize="fontSize20" fontWeight="fontWeightSemibold">
            In-progress
          </Text>
          <Paragraph marginBottom="space0">Auto renew every month until cancelled</Paragraph>
        </Box>
      </TimelineItem>
    </Timeline>
  );
}
