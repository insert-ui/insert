import {
  Box,
  Button,
  Icon,
  SidebarBody,
  SidebarNavigation,
  SidebarNavigationDisclosure,
  SidebarNavigationDisclosureHeading,
  SidebarNavigationDisclosureHeadingWrapper,
  SidebarNavigationDisclosurePanel,
  SidebarNavigationItem,
} from "@insert-ui/react";
import IconMessage from "@tabler/icons-react/icons/IconMessage";
import IconSearch from "@tabler/icons-react/icons/IconSearch";
import { useState } from "react";

export default function Example() {
  const [messaging, setMessaging] = useState(false);
  const [lookup, setLookup] = useState(false);

  return (
    <>
      <Box display="flex" flexWrap="wrap" gap="space20">
        <Button onPress={() => setMessaging(!messaging)} variant="secondary">
          Toggle messaging
        </Button>
        <Button onPress={() => setLookup(!lookup)} variant="secondary">
          Toggle lookup
        </Button>
      </Box>
      <Box backgroundColor="colorBackgroundInverse">
        <SidebarBody>
          <SidebarNavigation aria-label="Main" hideItemsOnCollapse hierarchical>
            <SidebarNavigationDisclosure isExpanded={messaging} onExpandedChange={setMessaging}>
              <SidebarNavigationDisclosureHeadingWrapper>
                <SidebarNavigationDisclosureHeading
                  icon={<Icon decorative icon={IconMessage} />}
                  selected
                >
                  Messaging
                </SidebarNavigationDisclosureHeading>
              </SidebarNavigationDisclosureHeadingWrapper>
              <SidebarNavigationDisclosurePanel>
                <SidebarNavigationItem href="https://www.twilio.com/docs/messaging">
                  Overview
                </SidebarNavigationItem>
              </SidebarNavigationDisclosurePanel>
            </SidebarNavigationDisclosure>
            <SidebarNavigationDisclosure isExpanded={lookup} onExpandedChange={setLookup}>
              <SidebarNavigationDisclosureHeadingWrapper>
                <SidebarNavigationDisclosureHeading icon={<Icon decorative icon={IconSearch} />}>
                  Lookup
                </SidebarNavigationDisclosureHeading>
              </SidebarNavigationDisclosureHeadingWrapper>
              <SidebarNavigationDisclosurePanel>
                <SidebarNavigationItem href="https://www.twilio.com/docs/lookup">
                  Lookup a phone number
                </SidebarNavigationItem>
              </SidebarNavigationDisclosurePanel>
            </SidebarNavigationDisclosure>
          </SidebarNavigation>
        </SidebarBody>
      </Box>
    </>
  );
}
