import { Timeline, TimelineItem } from "@insert-ui/react";

export default function IncludeTimestampsExample() {
  return (
    <Timeline>
      <TimelineItem timestamp="August 30, 2024" title="Event title" />
      <TimelineItem timestamp="August 29, 2024" title="Event title" />
      <TimelineItem timestamp="August 21, 2024" title="Event title" />
    </Timeline>
  );
}
