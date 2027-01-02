import { Anchor, Box, Button, Text } from "@insert-ui/react";
import { useId, useState, useSyncExternalStore } from "react";

const subscribeToNothing = () => () => {};

export default function SidebarLayout() {
  const hydrated = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );

  const id = useId();
  const [showHeader, setShowHeader] = useState(true);
  const [compact, setCompact] = useState(false);
  const activity = Array.from({ length: 12 }, (_, index) => 12 - index);

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space40">
      <Box alignItems="center" as="label" display="flex" gap="space30">
        <input
          checked={showHeader}
          disabled={!hydrated}
          onChange={(event) => setShowHeader(event.currentTarget.checked)}
          type="checkbox"
        />
        Show app header
      </Box>
      <Box display="flex" flexWrap="wrap" gap="space40" marginY="space50">
        <Anchor href={"#" + id + "-content"}>Skip to main content</Anchor>
        <Anchor href={"#" + id + "-nav"}>Skip to navigation</Anchor>
        {showHeader && <Anchor href={"#" + id + "-header"}>Skip to app header</Anchor>}
      </Box>
      <Box
        aria-label="Example app"
        maxHeight="size30"
        overflowY="auto"
        padding="space20"
        role="region"
        scrollPaddingTop={showHeader ? "5rem" : "0"}
        tabIndex={0}
      >
        {showHeader && (
          <Box
            as="header"
            backgroundColor="colorBackgroundWeak"
            display="flex"
            id={id + "-header"}
            justifyContent="flex-end"
            padding="space30"
            position="sticky"
            tabIndex={-1}
            top="0"
            zIndex="zIndex10"
          >
            <Button
              disabled={!hydrated}
              onPress={() => setCompact(!compact)}
              size="small"
              variant="secondary"
            >
              {compact ? "Roomy view" : "Compact view"}
            </Button>
          </Box>
        )}
        <Box alignItems="flex-start" display="flex" flexWrap="wrap" gap="space50" padding="space30">
          <Box aria-label="Activity" as="nav" id={id + "-nav"} tabIndex={-1}>
            <Anchor href={"#" + id + "-content"}>Activity</Anchor>
          </Box>
          <Box
            aria-label="Main content"
            as="section"
            flexGrow={1}
            id={id + "-content"}
            tabIndex={-1}
          >
            <Text as="p" fontWeight="fontWeightBold">
              Activity
            </Text>
            {activity.map((number) => (
              <Text as="p" key={number} marginTop={compact ? "space20" : "space50"}>
                Message {number} sent
              </Text>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
