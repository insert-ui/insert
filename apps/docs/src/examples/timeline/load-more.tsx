import { Button, Timeline, TimelineItem } from "@insert-ui/react";
import { useState } from "react";

const batchSize = 3;

const dates = Array.from({ length: 30 }, (_, index) => "August " + (index + 1) + ", 2024");

function focusEvent(event: HTMLLIElement | null) {
  event?.focus();
}

export default function LoadMoreExample() {
  const [count, setCount] = useState(batchSize);

  return (
    <>
      <Timeline aria-label="August events">
        {dates.slice(0, count).map((date, index) => {
          const startsFinalBatch = index === dates.length - batchSize;

          return (
            <TimelineItem
              key={date}
              ref={startsFinalBatch ? focusEvent : undefined}
              tabIndex={startsFinalBatch ? -1 : undefined}
              timestamp={date}
              title="Event title"
            >
              Event details
            </TimelineItem>
          );
        })}
      </Timeline>
      {count < dates.length && (
        <Button onClick={() => setCount(count + batchSize)} variant="secondary">
          Load more
        </Button>
      )}
    </>
  );
}
