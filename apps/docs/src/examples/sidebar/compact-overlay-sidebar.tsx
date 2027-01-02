import {
  Box,
  Button,
  Icon,
  Sidebar,
  SidebarBody,
  SidebarCollapseButton,
  SidebarFooter,
  SidebarHeader,
  SidebarHeaderIconButton,
  SidebarHeaderLabel,
  SidebarNavigation,
  SidebarNavigationItem,
  SidebarOverlayContentWrapper,
  Text,
} from "@insert-ui/react";
import IconApps from "@tabler/icons-react/icons/IconApps";
import IconHome from "@tabler/icons-react/icons/IconHome";
import { useState, useId } from "react";

export default function Example() {
  const id = useId();
  const [collapsed, setCollapsed] = useState(true);

  return (
    <Box height="size40" overflow="hidden" position="relative" transform="translateZ(0)">
      <Sidebar
        collapsed={collapsed}
        i18nMainContentSkipLinkText="Skip to main content"
        i18nNavigationSkipLinkText="Skip to navigation"
        id={id}
        mainContentSkipLinkID={id + "-content"}
        sidebarNavigationSkipLinkID={id + "-nav"}
        variant="compact"
      >
        <SidebarHeader>
          <SidebarHeaderIconButton as="a" href="https://console.twilio.com/">
            <Icon icon={IconApps} title="Go to Console homepage" />
          </SidebarHeaderIconButton>
          <SidebarHeaderLabel>Twilio Console</SidebarHeaderLabel>
        </SidebarHeader>
        <SidebarBody>
          <SidebarNavigation aria-label="Console">
            <SidebarNavigationItem
              href={"#" + id + "-content"}
              icon={<Icon decorative icon={IconHome} />}
              selected
            >
              Home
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
      <SidebarOverlayContentWrapper
        collapsed={collapsed}
        id={id + "-content"}
        padding="space40"
        tabIndex={-1}
        variant="compact"
      >
        <Button
          aria-controls={id}
          aria-expanded={!collapsed}
          onPress={() => setCollapsed(!collapsed)}
          variant="secondary"
        >
          Toggle Overlay Sidebar
        </Button>
        <Text as="p" marginTop="space40">
          Check your messages and manage your account.
        </Text>
      </SidebarOverlayContentWrapper>
    </Box>
  );
}
