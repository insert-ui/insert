import {
  Box,
  Icon,
  SidebarBody,
  SidebarNavigation,
  SidebarNavigationDisclosure,
  SidebarNavigationDisclosureHeading,
  SidebarNavigationDisclosureHeadingWrapper,
  SidebarNavigationDisclosurePanel,
  SidebarNavigationItem,
} from "@insert-ui/react";
import IconHome from "@tabler/icons-react/icons/IconHome";
import IconPlug from "@tabler/icons-react/icons/IconPlug";

export default function Example() {
  return (
    <Box backgroundColor="colorBackgroundInverse">
      <SidebarBody>
        <SidebarNavigation aria-label="Main navigation" hideItemsOnCollapse hierarchical>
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
        </SidebarNavigation>
      </SidebarBody>
    </Box>
  );
}
