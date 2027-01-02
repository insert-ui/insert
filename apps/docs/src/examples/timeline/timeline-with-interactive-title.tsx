import { Box, Timeline, TimelineItem, TimelineItemGroup } from "@insert-ui/react";
import { useState } from "react";

export default function TimelineWithInteractiveTitleExample() {
  const [moment, setMoment] = useState("");

  return (
    <Box maxWidth="size20">
      <Timeline>
        <TimelineItemGroup timestamp="Today – Wednesday, April 9, 2025">
          <TimelineItem
            onClick={() => setMoment("9:12 AM · Invoice billing issue for March cycle resolved")}
            timestamp="9:12 AM"
            title="Invoice billing issue for March cycle resolved"
          />
          <TimelineItem
            onClick={() =>
              setMoment("11:26 AM · Clarification on service tier limits for standard accounts")
            }
            timestamp="11:26 AM"
            title="Clarification on service tier limits for standard accounts"
          />
          <TimelineItem
            onClick={() => setMoment("1:45 PM · New user onboarding questions and setup steps")}
            timestamp="1:45 PM"
            title="New user onboarding questions and setup steps"
          />
        </TimelineItemGroup>
        <TimelineItemGroup timestamp="Yesterday – Tuesday, April 8, 2025">
          <TimelineItem
            onClick={() =>
              setMoment("10:15 AM · Account verification delay and next steps discussed")
            }
            timestamp="10:15 AM"
            title="Account verification delay and next steps discussed"
          />
          <TimelineItem
            onClick={() => setMoment("4:38 PM · Custom domain setup assistance provided")}
            timestamp="4:38 PM"
            title="Custom domain setup assistance provided"
          />
          <TimelineItem
            disabled
            onClick={() => setMoment("6:09 PM · Request to add additional admins to workspace")}
            timestamp="6:09 PM"
            title="Request to add additional admins to workspace"
          />
        </TimelineItemGroup>
      </Timeline>
      <Box as="output" display="block" marginTop="space40">
        {moment}
      </Box>
    </Box>
  );
}
