import { Timeline, TimelineItem } from "@insert-ui/react";
import IconAlertTriangle from "@tabler/icons-react/icons/IconAlertTriangle";
import IconProgress from "@tabler/icons-react/icons/IconProgress";

export default function AvoidStatusMarkersExample() {
  return (
    <Timeline>
      <TimelineItem icon={IconProgress} timestamp="August 30, 2024" title="Sending" />
      <TimelineItem icon={IconAlertTriangle} timestamp="August 29, 2024" title="Undelivered" />
    </Timeline>
  );
}
