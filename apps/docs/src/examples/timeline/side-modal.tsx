import {
  Box,
  Button,
  SideModal,
  SideModalBody,
  SideModalHeader,
  SideModalHeading,
  Timeline,
  TimelineItem,
} from "@insert-ui/react";
import { useRef, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { DialogTrigger } from "react-aria-components/Dialog";

const activity = [
  "Password reset completed",
  "Password reset requested",
  "Security alert sent",
  "Login from new device",
  "Unusual login attempt detected",
  "Two-factor authentication enabled",
  "Password changed",
  "Account created",
];

export default function SideModalExample() {
  const container = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState(5);

  return (
    <Box ref={container}>
      <Box as="figure" display="flex" flexDirection="column" margin="space0" marginBottom="space50">
        <Box
          alt="A side panel shows the complete event history without moving the main page."
          as="img"
          minWidth="size0"
          src="/timeline/timeline-infinite.png"
        />
      </Box>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <DialogTrigger>
          <Button variant="secondary">Show activity history</Button>
          <SideModal aria-label="Activity history">
            <SideModalHeader i18nDismissLabel="Close activity history">
              <SideModalHeading>Activity history</SideModalHeading>
            </SideModalHeader>
            <SideModalBody
              maxHeight="size30"
              onScroll={({ currentTarget }) => {
                if (
                  currentTarget.scrollHeight - currentTarget.scrollTop <=
                  currentTarget.clientHeight + 1
                ) {
                  setCount(activity.length);
                }
              }}
              tabIndex={0}
            >
              <Timeline>
                {activity.slice(0, count).map((event, index) => (
                  <TimelineItem
                    key={event}
                    timestamp={`September 1, 2024 | 9:${45 - index * 5} am`}
                    title={event}
                  />
                ))}
              </Timeline>
            </SideModalBody>
          </SideModal>
        </DialogTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
