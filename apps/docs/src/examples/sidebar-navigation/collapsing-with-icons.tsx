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
  SidebarPushContentWrapper,
  Text,
} from "@insert-ui/react";
import IconApps from "@tabler/icons-react/icons/IconApps";
import IconChartBar from "@tabler/icons-react/icons/IconChartBar";
import IconClipboardList from "@tabler/icons-react/icons/IconClipboardList";
import IconListNumbers from "@tabler/icons-react/icons/IconListNumbers";
import IconShieldCheck from "@tabler/icons-react/icons/IconShieldCheck";
import IconUserCog from "@tabler/icons-react/icons/IconUserCog";
import IconUsers from "@tabler/icons-react/icons/IconUsers";
import { useState, useId } from "react";

export default function Example() {
  const id = useId();
  const [collapsed, setCollapsed] = useState(false);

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
          <SidebarNavigation aria-label="main">
            <SidebarNavigationItem
              href="https://www.twilio.com/docs"
              icon={<Icon decorative icon={IconUserCog} />}
              selected
            >
              Admin
            </SidebarNavigationItem>
            <SidebarNavigationItem
              href="https://www.twilio.com/docs"
              icon={<Icon decorative icon={IconClipboardList} />}
            >
              Agent dashboard
            </SidebarNavigationItem>
            <SidebarNavigationItem
              href="https://www.twilio.com/docs"
              icon={<Icon decorative icon={IconUsers} />}
            >
              Teams view
            </SidebarNavigationItem>
            <SidebarNavigationItem
              href="https://www.twilio.com/docs"
              icon={<Icon decorative icon={IconListNumbers} />}
            >
              Queue stats
            </SidebarNavigationItem>
            <SidebarNavigationItem
              href="https://www.twilio.com/docs"
              icon={<Icon decorative icon={IconShieldCheck} />}
            >
              Privacy
            </SidebarNavigationItem>
            <SidebarNavigationItem
              href="https://www.twilio.com/docs"
              icon={<Icon decorative icon={IconChartBar} />}
            >
              Insights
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
      <SidebarPushContentWrapper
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
          Toggle Push Sidebar
        </Button>
        <Text as="p" marginTop="space40">
          Check your messages and manage your account.
        </Text>
      </SidebarPushContentWrapper>
    </Box>
  );
}
