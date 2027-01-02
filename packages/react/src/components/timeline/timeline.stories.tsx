import {
  Box,
  Button,
  SkeletonLoader,
  Timeline,
  TimelineItem,
  TimelineItemGroup,
} from "@insert-ui/react";
import IconUser from "@tabler/icons-react/icons/IconUser";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Timeline" });

export const Default = meta.story({
  render: () => (
    <Timeline aria-label="Activity">
      <TimelineItem timestamp="August 10, 2024 | 12:01:00 pm" title="Event title">
        Event details
      </TimelineItem>
      <TimelineItem timestamp="August 11, 2024 | 12:01:00 pm" title="Event title">
        Event details
      </TimelineItem>
      <TimelineItem timestamp="August 12, 2024 | 12:01:00 pm" title="Event title">
        Event details
      </TimelineItem>
      <TimelineItem title="Event without timestamp">Event details</TimelineItem>
    </Timeline>
  ),
});

export const WithIcons = meta.story({
  render: () => (
    <Timeline>
      <TimelineItem icon={IconUser} timestamp="12:01 pm" title="User added" />
      <TimelineItem icon={IconUser} timestamp="12:02 pm" title="User verified" />
      <TimelineItem timestamp="12:03 pm" title="Account ready" />
    </Timeline>
  ),
});

export const Collapsible = meta.story({
  render: () => (
    <Timeline>
      <TimelineItem collapsible timestamp="12:01 pm" title="Inbound call">
        Call details
      </TimelineItem>
      <TimelineItem timestamp="12:02 pm" title="Message">
        Message details
      </TimelineItem>
      <TimelineItem
        collapsible
        collapsibleLabelText="Follow-up details"
        timestamp="12:03 pm"
        title="Follow-up"
      >
        Send invoice
      </TimelineItem>
      <TimelineItem collapsible collapsibleHeading="See more details" title="Invoice">
        Payment due
      </TimelineItem>
    </Timeline>
  ),
});

export const Grouped = meta.story({
  render: () => (
    <Timeline>
      <TimelineItem timestamp="August 10, 2024" title="Account created" />
      <TimelineItemGroup icon={IconUser} timestamp="August 11, 2024">
        <TimelineItem timestamp="12:01 pm" title="Signed in" />
        <TimelineItem icon={IconUser} timestamp="12:02 pm" title="Verified" />
        <TimelineItem title="Signed out" />
      </TimelineItemGroup>
    </Timeline>
  ),
});

function History() {
  const [selected, setSelected] = useState("");
  const title = "Invoice billing issue for March cycle resolved";

  return (
    <Box maxWidth="size20">
      <Timeline>
        <TimelineItemGroup timestamp="Wednesday, April 9, 2025">
          <TimelineItem
            collapsible
            onClick={() => setSelected(title)}
            timestamp="9:12 AM"
            title={title}
          >
            Billing details
          </TimelineItem>
          <TimelineItem
            disabled
            onClick={() => setSelected("Admin request")}
            timestamp="6:09 PM"
            title="Request to add additional admins to workspace"
          />
        </TimelineItemGroup>
      </Timeline>
      <Box as="output">{selected}</Box>
    </Box>
  );
}

export const Interactive = meta.story({ render: () => <History /> });

function Events({ scroll = false }: { scroll?: boolean }) {
  const batch = scroll ? 10 : 3;
  const [count, setCount] = useState(batch);
  const [loading, setLoading] = useState(false);

  const events = (
    <Timeline aria-label="August events">
      {Array.from({ length: count }, (_, i) => (
        <TimelineItem key={i} timestamp={`August ${i + 1}, 2024`} title="Event title">
          Event details
        </TimelineItem>
      ))}
    </Timeline>
  );

  if (!scroll) {
    return (
      <>
        {events}
        {count < 30 && (
          <Button onClick={() => setCount(count + batch)} variant="secondary">
            Load more
          </Button>
        )}
      </>
    );
  }

  return (
    <Box
      aria-label="August activity"
      maxHeight="size30"
      onScroll={({ currentTarget }) => {
        if (
          loading ||
          count >= 30 ||
          currentTarget.scrollHeight - currentTarget.scrollTop > currentTarget.clientHeight + 1
        ) {
          return;
        }

        setLoading(true);
        setTimeout(() => {
          setCount(count + batch);
          setLoading(false);
        }, 1000);
      }}
      overflowY="auto"
      role="region"
      tabIndex={0}
    >
      {events}
      {loading && <SkeletonLoader aria-label="Loading events" role="status" />}
    </Box>
  );
}

export const LoadMore = meta.story({ render: () => <Events /> });

export const InfiniteScroll = meta.story({ render: () => <Events scroll /> });

export const Customization = meta.story({
  render: () => (
    <Timeline
      _hover={{ backgroundColor: "colorBackground" }}
      {...{
        '& [data-paste-element="ACTIVITY_ITEM_CONTENT"]': {
          borderInlineStartColor: "colorBorderStrong",
          borderInlineStartStyle: "solid",
          borderInlineStartWidth: "borderWidth20",
          paddingInlineStart: "space60",
        },
        '& [data-paste-element="ACTIVITY_ITEM_ICON_DOT"]': {
          backgroundColor: "colorBackgroundBrand20",
          borderRadius: "borderRadius10",
        },
        '& [data-paste-element="ACTIVITY_ITEM_ICON"]': {
          borderColor: "colorBorderStrong",
          borderRadius: "borderRadiusCircle",
          borderStyle: "solid",
          borderWidth: "borderWidth10",
          color: "colorTextLink",
          padding: "space20",
          size: "sizeIcon40",
        },
        '& [data-paste-element="ACTIVITY_ITEM_SEPARATOR"]::after': {
          borderInlineStartColor: "colorBorderStrong",
          borderInlineStartWidth: "borderWidth30",
        },
        '& [data-paste-element="ACTIVITY_ITEM_TIMESTAMP"]': { color: "colorTextWarningStrong" },
        '& [data-paste-element="ACTIVITY_ITEM_TITLE"]': {
          color: "colorTextLink",
          fontStyle: "italic",
        },
      }}
      element="ACTIVITY"
      padding={{ base: "space30", md: "space60" }}
    >
      <TimelineItem
        _hover={{ backgroundColor: "colorBackgroundStrong" }}
        columnGap={{ md: "space60" }}
        element="ACTIVITY_ITEM"
        timestamp="August 10, 2024"
        title="Account created"
      >
        Event details
      </TimelineItem>
      <TimelineItem
        element="ACTIVITY_ITEM"
        icon={IconUser}
        timestamp="August 10, 2024 | 12:48 pm"
        title="User added"
      >
        Event details
      </TimelineItem>
      <TimelineItemGroup
        _hover={{ backgroundColor: "colorBackgroundStrong" }}
        columnGap={{ md: "space60" }}
        element="ACTIVITY_GROUP"
        timestamp="August 11, 2024"
      >
        <TimelineItem timestamp="12:02 pm" title="Verified" />
      </TimelineItemGroup>
    </Timeline>
  ),
});

export const RightToLeft = meta.story({
  render: () => (
    <Timeline dir="rtl" lang="ar" maxWidth="size20">
      <TimelineItemGroup timestamp="الأمس">
        <TimelineItem title="تم إنشاء الحساب" />
        <TimelineItemGroup timestamp="مساءً">
          <TimelineItem title="تم إرسال رسالة للتحقق من عنوان البريد الإلكتروني" />
        </TimelineItemGroup>
      </TimelineItemGroup>
      <TimelineItem collapsible icon={IconUser} timestamp="اليوم" title="تم التحقق من الحساب">
        اكتمل التسجيل
      </TimelineItem>
    </Timeline>
  ),
});
