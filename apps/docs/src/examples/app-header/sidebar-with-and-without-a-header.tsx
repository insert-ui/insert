import {
  Box,
  Button,
  Text,
  Icon,
  Sidebar,
  SidebarBody,
  SidebarNavigation,
  SidebarNavigationItem,
  SidebarFooter,
  SidebarCollapseButton,
  SidebarPushContentWrapper,
} from "@insert-ui/react";
import IconActivity from "@tabler/icons-react/icons/IconActivity";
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
  const [collapsed, setCollapsed] = useState(false);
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
      <Box overflow="hidden" position="relative" transform="translateZ(0)">
        <Sidebar
          collapsed={collapsed}
          i18nMainContentSkipLinkText="Skip to main content"
          i18nNavigationSkipLinkText="Skip to navigation"
          id={id}
          mainContentSkipLinkID={id + "-content"}
          sidebarNavigationSkipLinkID={id + "-nav"}
          variant="compact"
          {...(showHeader
            ? { i18nTopbarSkipLinkText: "Skip to app header", topbarSkipLinkID: id + "-header" }
            : { i18nTopbarSkipLinkText: undefined, topbarSkipLinkID: undefined })}
        >
          <SidebarBody>
            <SidebarNavigation aria-label="Activity">
              <SidebarNavigationItem
                href={"#" + id + "-content"}
                icon={<Icon decorative icon={IconActivity} />}
                selected
              >
                Activity
              </SidebarNavigationItem>
            </SidebarNavigation>
          </SidebarBody>
          <SidebarFooter>
            <SidebarCollapseButton
              i18nCollapseLabel="Close sidebar"
              i18nExpandLabel="Open sidebar"
              onPress={() => setCollapsed(!collapsed)}
            />
          </SidebarFooter>
        </Sidebar>
        <SidebarPushContentWrapper collapsed={collapsed} variant="compact">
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
            <Box padding="space30">
              <Button
                aria-controls={id}
                aria-expanded={!collapsed}
                onPress={() => setCollapsed(!collapsed)}
                variant="secondary"
              >
                Toggle sidebar
              </Button>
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
        </SidebarPushContentWrapper>
      </Box>
    </Box>
  );
}
