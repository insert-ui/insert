import { Timeline, TimelineItem } from "@insert-ui/react";
import IconMessagePlus from "@tabler/icons-react/icons/IconMessagePlus";
import IconSend from "@tabler/icons-react/icons/IconSend";
import IconBan from "@tabler/icons-react/icons/IconBan";

export default function TimelineWithIconsExample() {
  return (
    <Timeline>
      <TimelineItem
        icon={IconMessagePlus}
        timestamp="August 10, 2024 | 12:38 pm | 0 s"
        title="Message created"
      >
        Twilio Platform
      </TimelineItem>
      <TimelineItem timestamp="August 10, 2024 | 12:38 pm | 0.04 s" title="Enqueued">
        Twilio Platform
      </TimelineItem>
      <TimelineItem timestamp="August 10, 2024 | 12:38 pm | 0.09 s" title="Dequeued">
        Twilio Platform
      </TimelineItem>
      <TimelineItem icon={IconSend} timestamp="August 10, 2024 | 12:38 pm | 0.20 s" title="Sent">
        Twilio Platform
      </TimelineItem>
      <TimelineItem
        icon={IconBan}
        timestamp="August 10, 2024 | 12:38 pm | 0.24 s"
        title="Undelivered"
      >
        Twilio Platform
      </TimelineItem>
    </Timeline>
  );
}
