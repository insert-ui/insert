import type { JSX, MouseEventHandler } from "react";
import { Box } from "../box/index.ts";
import { Button } from "../button/index.ts";
import { DetailText } from "../detail-text/index.ts";
import {
  SummaryDetail,
  SummaryDetailContent,
  SummaryDetailHeading,
  SummaryDetailHeadingContent,
  SummaryDetailToggleButton,
} from "../summary-detail/index.ts";
import { Truncate } from "../truncate/index.ts";
import { TimelineRow, type RowProps } from "./timeline-row.tsx";

export type TimelineItemProps = Omit<RowProps, "title" | "onClick"> & {
  collapsibleLabelText?: string;
  disabled?: boolean;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  title: string;
} & (
    | { collapsible?: false; collapsibleHeading?: string }
    | { collapsible: boolean; collapsibleHeading?: string; timestamp: string }
    | { collapsible: boolean; collapsibleHeading: string }
  );

export function TimelineItem({
  children,
  collapsible,
  collapsibleHeading,
  collapsibleLabelText,
  disabled,
  element = "TIMELINE_ITEM",
  onClick,
  timestamp,
  title,
  ...props
}: TimelineItemProps): JSX.Element {
  return (
    <TimelineRow {...props} element={element}>
      <Box
        data-paste-element={element + "_CONTENT_WRAPPER"}
        display="flex"
        flex="1"
        flexDirection="column"
        fontFamily="fontFamilyText"
        fontSize="fontSize20"
        fontWeight="fontWeightMedium"
        lineHeight="lineHeight20"
        minWidth="size0"
        overflowWrap="anywhere"
        paddingBottom="space60"
      >
        {onClick ? (
          <Button
            _disabled={{ color: "colorTextWeaker" }}
            _focus={{ boxShadow: "shadowFocus", color: "colorTextLink" }}
            _hover={{ color: "colorTextLink" }}
            color="colorText"
            data-paste-element={element + "_TITLE_INTERACTIVE"}
            disabled={disabled}
            display="block"
            fontSize="fontSize30"
            fontWeight="fontWeightSemibold"
            letterSpacing="-0.28px"
            lineHeight="lineHeight20"
            onClick={onClick}
            paddingY="space10"
            size="reset"
            textAlign="start"
            textDecoration="underline"
            variant="reset"
          >
            <Truncate title={title}>{title}</Truncate>
          </Button>
        ) : (
          <Box
            as="span"
            color="colorText"
            data-paste-element={element + "_TITLE"}
            fontSize="fontSize30"
            fontWeight="fontWeightSemibold"
            letterSpacing="-0.28px"
            lineHeight="lineHeight20"
            paddingY="space10"
          >
            {title}
          </Box>
        )}
        {collapsible ? (
          <SummaryDetail element={element + "_SUMMARY_DETAIL"}>
            <SummaryDetailHeading columnGap="space10" element={element + "_SUMMARY_DETAIL_HEADING"}>
              <SummaryDetailToggleButton
                aria-label={collapsibleLabelText}
                element={element + "_SUMMARY_DETAIL_TOGGLE_BUTTON"}
              />
              <SummaryDetailHeadingContent element={element + "_SUMMARY_DETAIL_HEADING_CONTENT"}>
                <DetailText
                  as="span"
                  data-paste-element={element + "_TIMESTAMP"}
                  marginTop="space0"
                >
                  {timestamp || collapsibleHeading}
                </DetailText>
              </SummaryDetailHeadingContent>
            </SummaryDetailHeading>
            <SummaryDetailContent element={element + "_SUMMARY_DETAIL_CONTENT"}>
              <>{children}</>
            </SummaryDetailContent>
          </SummaryDetail>
        ) : (
          <>
            {timestamp && (
              <DetailText as="span" data-paste-element={element + "_TIMESTAMP"} marginTop="space0">
                {timestamp}
              </DetailText>
            )}
            {children != null && <Box data-paste-element={element + "_CONTENT"}>{children}</Box>}
          </>
        )}
      </Box>
    </TimelineRow>
  );
}
