import { Box, SkeletonLoader, Timeline, TimelineItem } from "@insert-ui/react";
import { useState } from "react";

const dates = Array.from({ length: 30 }, (_, index) => "August " + (index + 1) + ", 2024");

export default function InfiniteScrollExample() {
  const [count, setCount] = useState(10);
  const [loading, setLoading] = useState(false);

  return (
    <Box
      aria-label="August activity"
      maxHeight="size30"
      onScroll={({ currentTarget }) => {
        if (
          loading ||
          count >= dates.length ||
          currentTarget.scrollHeight - currentTarget.scrollTop > currentTarget.clientHeight + 1
        ) {
          return;
        }

        setLoading(true);
        setTimeout(() => {
          setCount(count + 10);
          setLoading(false);
        }, 1000);
      }}
      overflowY="auto"
      role="region"
      tabIndex={0}
    >
      <Timeline>
        {dates.slice(0, count).map((date) => (
          <TimelineItem key={date} timestamp={date} title="Event title">
            Event details
          </TimelineItem>
        ))}
      </Timeline>
      {loading && <SkeletonLoader aria-label="Loading events" role="status" />}
    </Box>
  );
}
