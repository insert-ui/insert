import {
  Box,
  Icon,
  SidebarBetaBadge,
  SidebarBody,
  SidebarNavigation,
  SidebarNavigationDisclosure,
  SidebarNavigationDisclosureHeading,
  SidebarNavigationDisclosureHeadingWrapper,
  SidebarNavigationDisclosurePanel,
  SidebarNavigationItem,
} from "@insert-ui/react";
import IconArrowsExchange from "@tabler/icons-react/icons/IconArrowsExchange";
import IconHome from "@tabler/icons-react/icons/IconHome";
import IconListCheck from "@tabler/icons-react/icons/IconListCheck";
import IconPlug from "@tabler/icons-react/icons/IconPlug";
import IconSettings from "@tabler/icons-react/icons/IconSettings";
import IconShieldCheck from "@tabler/icons-react/icons/IconShieldCheck";
import IconSpeakerphone from "@tabler/icons-react/icons/IconSpeakerphone";

export default function Example() {
  return (
    <Box backgroundColor="colorBackgroundInverse">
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
              <SidebarNavigationDisclosureHeading icon={<Icon decorative icon={IconShieldCheck} />}>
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
    </Box>
  );
}
