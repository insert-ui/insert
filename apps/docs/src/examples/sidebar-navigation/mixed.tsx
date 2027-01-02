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
import IconPlug from "@tabler/icons-react/icons/IconPlug";
import IconShieldCheck from "@tabler/icons-react/icons/IconShieldCheck";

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
          <SidebarNavigationItem
            href="https://www.twilio.com/docs"
            icon={<Icon decorative icon={IconArrowsExchange} />}
          >
            Reverse ETL <SidebarBetaBadge as="span">Beta</SidebarBetaBadge>
          </SidebarNavigationItem>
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
        </SidebarNavigation>
      </SidebarBody>
    </Box>
  );
}
