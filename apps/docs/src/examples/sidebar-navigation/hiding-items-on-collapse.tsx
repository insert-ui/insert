import {
  Box,
  Button,
  Icon,
  Sidebar,
  SidebarBetaBadge,
  SidebarBody,
  SidebarCollapseButton,
  SidebarFooter,
  SidebarHeader,
  SidebarHeaderIconButton,
  SidebarHeaderLabel,
  SidebarNavigation,
  SidebarNavigationDisclosure,
  SidebarNavigationDisclosureHeading,
  SidebarNavigationDisclosureHeadingWrapper,
  SidebarNavigationDisclosurePanel,
  SidebarNavigationItem,
  SidebarPushContentWrapper,
  Text,
} from "@insert-ui/react";
import IconApps from "@tabler/icons-react/icons/IconApps";
import IconArrowsExchange from "@tabler/icons-react/icons/IconArrowsExchange";
import IconHome from "@tabler/icons-react/icons/IconHome";
import IconListCheck from "@tabler/icons-react/icons/IconListCheck";
import IconPlug from "@tabler/icons-react/icons/IconPlug";
import IconSettings from "@tabler/icons-react/icons/IconSettings";
import IconShieldCheck from "@tabler/icons-react/icons/IconShieldCheck";
import IconSpeakerphone from "@tabler/icons-react/icons/IconSpeakerphone";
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
          <SidebarNavigation aria-label="main" hideItemsOnCollapse hierarchical>
            <SidebarNavigationItem
              href="https://www.twilio.com/docs"
              icon={<Icon decorative icon={IconHome} />}
            >
              Home
            </SidebarNavigationItem>
            <SidebarNavigationDisclosure defaultExpanded>
              <SidebarNavigationDisclosureHeadingWrapper>
                <SidebarNavigationDisclosureHeading
                  icon={<Icon decorative icon={IconPlug} />}
                  selected
                >
                  Connections
                </SidebarNavigationDisclosureHeading>
              </SidebarNavigationDisclosureHeadingWrapper>
              <SidebarNavigationDisclosurePanel>
                <SidebarNavigationItem href="https://www.twilio.com/docs" selected>
                  Overview
                </SidebarNavigationItem>
              </SidebarNavigationDisclosurePanel>
            </SidebarNavigationDisclosure>
            <SidebarNavigationDisclosure>
              <SidebarNavigationDisclosureHeadingWrapper>
                <SidebarNavigationDisclosureHeading
                  icon={<Icon decorative icon={IconArrowsExchange} />}
                >
                  Reverse ETL
                </SidebarNavigationDisclosureHeading>
                <SidebarBetaBadge as="span">Beta</SidebarBetaBadge>
              </SidebarNavigationDisclosureHeadingWrapper>
              <SidebarNavigationDisclosurePanel>
                <SidebarNavigationItem href="https://www.twilio.com/docs">
                  Overview
                </SidebarNavigationItem>
              </SidebarNavigationDisclosurePanel>
            </SidebarNavigationDisclosure>
            <SidebarNavigationDisclosure>
              <SidebarNavigationDisclosureHeadingWrapper>
                <SidebarNavigationDisclosureHeading
                  icon={<Icon decorative icon={IconShieldCheck} />}
                >
                  Privacy
                </SidebarNavigationDisclosureHeading>
              </SidebarNavigationDisclosureHeadingWrapper>
              <SidebarNavigationDisclosurePanel>
                <SidebarNavigationItem href="https://www.twilio.com/docs">
                  Overview
                </SidebarNavigationItem>
              </SidebarNavigationDisclosurePanel>
            </SidebarNavigationDisclosure>
            <SidebarNavigationDisclosure>
              <SidebarNavigationDisclosureHeadingWrapper>
                <SidebarNavigationDisclosureHeading icon={<Icon decorative icon={IconListCheck} />}>
                  Protocols
                </SidebarNavigationDisclosureHeading>
              </SidebarNavigationDisclosureHeadingWrapper>
              <SidebarNavigationDisclosurePanel>
                <SidebarNavigationItem href="https://www.twilio.com/docs">
                  Overview
                </SidebarNavigationItem>
              </SidebarNavigationDisclosurePanel>
            </SidebarNavigationDisclosure>
            <SidebarNavigationDisclosure>
              <SidebarNavigationDisclosureHeadingWrapper>
                <SidebarNavigationDisclosureHeading
                  icon={<Icon decorative icon={IconSpeakerphone} />}
                >
                  Engage
                </SidebarNavigationDisclosureHeading>
              </SidebarNavigationDisclosureHeadingWrapper>
              <SidebarNavigationDisclosurePanel>
                <SidebarNavigationItem href="https://www.twilio.com/docs">
                  Overview
                </SidebarNavigationItem>
              </SidebarNavigationDisclosurePanel>
            </SidebarNavigationDisclosure>
            <SidebarNavigationDisclosure>
              <SidebarNavigationDisclosureHeadingWrapper>
                <SidebarNavigationDisclosureHeading icon={<Icon decorative icon={IconSettings} />}>
                  Settings
                </SidebarNavigationDisclosureHeading>
              </SidebarNavigationDisclosureHeadingWrapper>
              <SidebarNavigationDisclosurePanel>
                <SidebarNavigationItem href="https://www.twilio.com/docs">
                  Overview
                </SidebarNavigationItem>
              </SidebarNavigationDisclosurePanel>
            </SidebarNavigationDisclosure>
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
