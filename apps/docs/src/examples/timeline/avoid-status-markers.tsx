import { Timeline, TimelineItem } from "@insert-ui/react";
import IconAlertTriangle from "@tabler/icons-react/icons/IconAlertTriangle";

export default function AvoidStatusMarkersExample() {
  return (
    <Timeline>
      <TimelineItem timestamp="August 30, 2024" title="Sending" />
      <TimelineItem icon={IconAlertTriangle} timestamp="August 29, 2024" title="Undelivered" />
    </Timeline>
  );
}
