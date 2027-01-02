import { Timeline, TimelineItem } from "@insert-ui/react";

export default function AboutTimelineExample() {
  return (
    <Timeline>
      <TimelineItem timestamp="August 24, 2024" title="Event title">
        Event details
      </TimelineItem>
      <TimelineItem timestamp="August 29, 2024" title="Event title">
        Event details
      </TimelineItem>
      <TimelineItem timestamp="August 30, 2024" title="Event title">
        Event details
      </TimelineItem>
    </Timeline>
  );
}
