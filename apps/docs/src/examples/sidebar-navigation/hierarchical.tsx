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
  SidebarNavigationSeparator,
} from "@insert-ui/react";
import IconMessage from "@tabler/icons-react/icons/IconMessage";
import IconSearch from "@tabler/icons-react/icons/IconSearch";
import IconVideo from "@tabler/icons-react/icons/IconVideo";

export default function Example() {
  return (
    <Box backgroundColor="colorBackgroundInverse">
      <SidebarBody>
        <SidebarNavigation aria-label="main" hideItemsOnCollapse hierarchical>
          <SidebarNavigationDisclosure defaultExpanded>
            <SidebarNavigationDisclosureHeadingWrapper>
              <SidebarNavigationDisclosureHeading
                icon={<Icon decorative icon={IconMessage} />}
                selected
              >
                Messaging
              </SidebarNavigationDisclosureHeading>
            </SidebarNavigationDisclosureHeadingWrapper>
            <SidebarNavigationDisclosurePanel>
              <SidebarNavigationItem href="https://www.twilio.com/docs">
                Overview
              </SidebarNavigationItem>
              <SidebarNavigationDisclosure defaultExpanded>
                <SidebarNavigationDisclosureHeadingWrapper>
                  <SidebarNavigationDisclosureHeading selected>
                    Try it out
                  </SidebarNavigationDisclosureHeading>
                </SidebarNavigationDisclosureHeadingWrapper>
                <SidebarNavigationDisclosurePanel>
                  <SidebarNavigationItem href="https://www.twilio.com/docs">
                    Send an SMS
                  </SidebarNavigationItem>
                  <SidebarNavigationItem href="https://www.twilio.com/docs" selected>
                    Send a WhatsApp message
                  </SidebarNavigationItem>
                </SidebarNavigationDisclosurePanel>
              </SidebarNavigationDisclosure>
              <SidebarNavigationItem href="https://www.twilio.com/docs">
                Services
              </SidebarNavigationItem>
              <SidebarNavigationDisclosure>
                <SidebarNavigationDisclosureHeadingWrapper>
                  <SidebarNavigationDisclosureHeading>Senders</SidebarNavigationDisclosureHeading>
                </SidebarNavigationDisclosureHeadingWrapper>
                <SidebarNavigationDisclosurePanel>
                  <SidebarNavigationItem href="https://www.twilio.com/docs">
                    Addons
                  </SidebarNavigationItem>
                  <SidebarNavigationItem href="https://www.twilio.com/docs">
                    Navigation Item
                  </SidebarNavigationItem>
                  <SidebarNavigationItem href="https://www.twilio.com/docs">
                    Navigation Item
                  </SidebarNavigationItem>
                </SidebarNavigationDisclosurePanel>
              </SidebarNavigationDisclosure>
              <SidebarNavigationDisclosure>
                <SidebarNavigationDisclosureHeadingWrapper>
                  <SidebarNavigationDisclosureHeading>Settings</SidebarNavigationDisclosureHeading>
                </SidebarNavigationDisclosureHeadingWrapper>
                <SidebarNavigationDisclosurePanel>
                  <SidebarNavigationItem href="#">Addons</SidebarNavigationItem>
                  <SidebarNavigationItem href="https://www.twilio.com/docs">
                    Navigation Item
                  </SidebarNavigationItem>
                  <SidebarNavigationItem href="https://www.twilio.com/docs">
                    Navigation Item
                  </SidebarNavigationItem>
                </SidebarNavigationDisclosurePanel>
              </SidebarNavigationDisclosure>
            </SidebarNavigationDisclosurePanel>
          </SidebarNavigationDisclosure>
          <SidebarNavigationDisclosure>
            <SidebarNavigationDisclosureHeadingWrapper>
              <SidebarNavigationDisclosureHeading icon={<Icon decorative icon={IconSearch} />}>
                Lookup
              </SidebarNavigationDisclosureHeading>
            </SidebarNavigationDisclosureHeadingWrapper>
            <SidebarNavigationDisclosurePanel>
              <SidebarNavigationItem href="https://www.twilio.com/docs">
                Lookup a phone number
              </SidebarNavigationItem>
            </SidebarNavigationDisclosurePanel>
          </SidebarNavigationDisclosure>
          <SidebarNavigationSeparator />
          <SidebarNavigationDisclosure>
            <SidebarNavigationDisclosureHeadingWrapper>
              <SidebarNavigationDisclosureHeading icon={<Icon decorative icon={IconVideo} />}>
                Video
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
