import {
  Box,
  Button,
  Icon,
  Menu,
  MenuItem,
  MenuTrigger,
  Popover,
  SidebarBetaBadge,
  SidebarBody,
  SidebarNavigation,
  SidebarNavigationDisclosure,
  SidebarNavigationDisclosureHeading,
  SidebarNavigationDisclosureHeadingWrapper,
  SidebarNavigationDisclosurePanel,
  SidebarNavigationItem,
  Text,
} from "@insert-ui/react";
import IconDots from "@tabler/icons-react/icons/IconDots";
import IconMessage from "@tabler/icons-react/icons/IconMessage";
import IconSearch from "@tabler/icons-react/icons/IconSearch";
import { useState } from "react";

export default function Example() {
  const [pinned, setPinned] = useState(["Messaging", "Lookup"]);
  const [beta, setBeta] = useState(false);

  return (
    <>
      <Box backgroundColor="colorBackgroundInverse">
        <SidebarBody>
          <SidebarNavigation aria-label="Main" hideItemsOnCollapse hierarchical>
            {pinned.includes("Messaging") && (
              <SidebarNavigationDisclosure>
                <SidebarNavigationDisclosureHeadingWrapper>
                  <SidebarNavigationDisclosureHeading
                    icon={<Icon decorative icon={IconMessage} />}
                    selected
                  >
                    Messaging
                  </SidebarNavigationDisclosureHeading>
                  <MenuTrigger>
                    <Button size="icon_small" variant="inverse_link">
                      <Icon icon={IconDots} title="More Messaging actions" />
                    </Button>
                    <Popover>
                      <Menu aria-label="Messaging preferences">
                        <MenuItem
                          onAction={() => setPinned(pinned.filter((item) => item !== "Messaging"))}
                        >
                          Unpin from sidebar
                        </MenuItem>
                        <MenuItem href="https://www.twilio.com/docs">Go to docs</MenuItem>
                      </Menu>
                    </Popover>
                  </MenuTrigger>
                </SidebarNavigationDisclosureHeadingWrapper>
                <SidebarNavigationDisclosurePanel>
                  <SidebarNavigationItem href="https://www.twilio.com/docs/messaging">
                    Overview
                  </SidebarNavigationItem>
                </SidebarNavigationDisclosurePanel>
              </SidebarNavigationDisclosure>
            )}
            {pinned.includes("Lookup") && (
              <SidebarNavigationDisclosure>
                <SidebarNavigationDisclosureHeadingWrapper>
                  <SidebarNavigationDisclosureHeading icon={<Icon decorative icon={IconSearch} />}>
                    Lookup
                  </SidebarNavigationDisclosureHeading>
                  <SidebarBetaBadge aria-expanded={beta} as="button" onClick={() => setBeta(!beta)}>
                    Beta
                  </SidebarBetaBadge>
                  <MenuTrigger>
                    <Button size="icon_small" variant="inverse_link">
                      <Icon icon={IconDots} title="More Lookup actions" />
                    </Button>
                    <Popover>
                      <Menu aria-label="Lookup preferences">
                        <MenuItem
                          onAction={() => setPinned(pinned.filter((item) => item !== "Lookup"))}
                        >
                          Unpin from sidebar
                        </MenuItem>
                        <MenuItem href="https://www.twilio.com/docs">Go to docs</MenuItem>
                      </Menu>
                    </Popover>
                  </MenuTrigger>
                </SidebarNavigationDisclosureHeadingWrapper>
                <SidebarNavigationDisclosurePanel>
                  <SidebarNavigationItem href="https://www.twilio.com/docs/lookup">
                    Lookup a phone number
                  </SidebarNavigationItem>
                </SidebarNavigationDisclosurePanel>
              </SidebarNavigationDisclosure>
            )}
          </SidebarNavigation>
        </SidebarBody>
      </Box>
      {beta && pinned.includes("Lookup") && (
        <Text as="p">Lookup is in beta. Features may change.</Text>
      )}
      {pinned.length < 2 && (
        <Button onPress={() => setPinned(["Messaging", "Lookup"])} variant="secondary">
          Restore pins
        </Button>
      )}
    </>
  );
}
