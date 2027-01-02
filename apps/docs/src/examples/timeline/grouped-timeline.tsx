import { Box, Paragraph, Text, Timeline, TimelineItem, TimelineItemGroup } from "@insert-ui/react";
import IconCalendar from "@tabler/icons-react/icons/IconCalendar";

export default function GroupedTimelineExample() {
  return (
    <Timeline>
      <TimelineItemGroup icon={IconCalendar} timestamp="September 17, 2024">
        <TimelineItem title="Filter Pattern">
          <Box display="flex" flexDirection="column" marginTop="space20" rowGap="space30">
            <Text as="span" color="colorText" fontSize="fontSize20" fontWeight="fontWeightSemibold">
              In-progress
            </Text>
            <Paragraph marginBottom="space0">
              Filters enable users to narrow down and refine results across various types of content
              pages, including rich content pages, data tables, lists, data insights, and more.
            </Paragraph>
          </Box>
        </TimelineItem>
        <TimelineItem title="Timeline component">
          <Box display="flex" flexDirection="column" marginTop="space20" rowGap="space30">
            <Text as="span" color="colorText" fontSize="fontSize20" fontWeight="fontWeightSemibold">
              In-progress
            </Text>
            <Paragraph marginBottom="space0">
              A component used to display a list of events that occurred in chronological order.
            </Paragraph>
          </Box>
        </TimelineItem>
      </TimelineItemGroup>
      <TimelineItemGroup icon={IconCalendar} timestamp="November 17, 2024">
        <TimelineItem title="Callout component, refined">
          <Box marginTop="space20">
            <Text
              as="span"
              color="colorTextWeak"
              fontSize="fontSize20"
              fontWeight="fontWeightSemibold"
            >
              To do
            </Text>
          </Box>
        </TimelineItem>
      </TimelineItemGroup>
      <TimelineItem
        collapsible
        collapsibleHeading="More details"
        icon={IconCalendar}
        title="Pricing cards"
      >
        <Paragraph marginBottom="space0">
          The delivery timeline for the Pricing Pattern is pending approval from the broader team.
        </Paragraph>
      </TimelineItem>
    </Timeline>
  );
}
