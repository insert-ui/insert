import { Timeline, TimelineItem } from "@insert-ui/react";

export default function AvoidTaskNavigationExample() {
  return (
    <Timeline>
      <TimelineItem timestamp="August 30, 2024" title="Sign up" />
      <TimelineItem timestamp="August 29, 2024" title="Validate email" />
      <TimelineItem timestamp="August 21, 2024" title="Complete profile" />
    </Timeline>
  );
}
