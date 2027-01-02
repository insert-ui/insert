import { Button, Timeline, TimelineItem } from "@insert-ui/react";
import { useState } from "react";

const dates = Array.from({ length: 30 }, (_, index) => "August " + (index + 1) + ", 2024");

export default function LoadMoreExample() {
  const [count, setCount] = useState(3);

  return (
    <>
      <Timeline aria-label="August events">
        {dates.slice(0, count).map((date) => (
          <TimelineItem key={date} timestamp={date} title="Event title">
            Event details
          </TimelineItem>
        ))}
      </Timeline>
      {count < dates.length && (
        <Button onClick={() => setCount(count + 3)} variant="secondary">
          Load more
        </Button>
      )}
    </>
  );
}
