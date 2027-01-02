import type { JSX } from "react";
import { Box } from "../box/index.ts";
import { DetailText } from "../detail-text/index.ts";
import { Timeline } from "./timeline.tsx";
import { TimelineRow, type RowProps } from "./timeline-row.tsx";

export type TimelineItemGroupProps = RowProps;

export function TimelineItemGroup({
  children,
  element = "TIMELINE_ITEM_GROUP",
  timestamp,
  ...props
}: TimelineItemGroupProps): JSX.Element {
  return (
    <TimelineRow {...props} element={element}>
      <Box
        data-paste-element={element + "_CONTENT_WRAPPER"}
        flex="1"
        minWidth="size0"
        overflowWrap="anywhere"
      >
        {timestamp && (
          <Box
            data-paste-element={element + "_TIMESTAMP"}
            marginBottom="space30"
            marginTop="space10"
          >
            <DetailText data-paste-element={element + "_TIMESTAMP_DETAIL_TEXT"} marginTop="space0">
              {timestamp}
            </DetailText>
          </Box>
        )}
        <Timeline aria-label={timestamp} data-timeline-group="" element={element + "_CONTENT"}>
          {children}
        </Timeline>
      </Box>
    </TimelineRow>
  );
}
