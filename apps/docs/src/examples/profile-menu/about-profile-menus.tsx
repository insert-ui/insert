import {
  Avatar,
  Badge,
  Box,
  Button,
  Icon,
  Menu,
  MenuHeader,
  MenuItem,
  MenuSection,
  MenuSeparator,
  MenuTrigger,
  Popover,
  Text,
} from "@insert-ui/react";
import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";
import IconLanguage from "@tabler/icons-react/icons/IconLanguage";
import IconPalette from "@tabler/icons-react/icons/IconPalette";
import IconUser from "@tabler/icons-react/icons/IconUser";
import { useRef, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import type { Selection } from "react-aria-components";

export default function ProfileMenu() {
  const container = useRef<HTMLDivElement>(null);
  const [language, setLanguage] = useState<Selection>(new Set(["English"]));
  const [theme, setTheme] = useState("Light");
  const [message, setMessage] = useState("");

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <MenuTrigger>
          <Button aria-label="Profile for Alex Chen" size="reset" variant="reset">
            <Avatar aria-hidden="true" icon={IconUser} name="Alex Chen" size="sizeIcon40" />
            <Icon decorative icon={IconChevronDown} />
          </Button>
          <Popover>
            <Menu aria-label="Profile actions" style={{ maxHeight: "inherit" }}>
              <MenuSection>
                <MenuHeader>
                  <Avatar aria-hidden="true" icon={IconUser} name="Alex Chen" size="sizeIcon80" />
                  <Box overflowWrap="anywhere">
                    Alex Chen
                    <Text as="span" display="block" fontWeight="fontWeightNormal">
                      alex@example.com
                    </Text>
                  </Box>
                </MenuHeader>
                <MenuItem
                  columnGap="space30"
                  href="/avatar"
                  id="avatar"
                  justifyContent="flex-start"
                  textValue="Avatar guide"
                >
                  <Icon decorative icon={IconUser} /> Avatar guide
                </MenuItem>
                <MenuItem id="settings" isDisabled>
                  User settings
                </MenuItem>
                <MenuItem
                  id="theme"
                  onAction={() => setTheme(theme === "Light" ? "Dark" : "Light")}
                  textValue="Theme"
                >
                  <Box alignItems="center" as="span" columnGap="space30" display="flex">
                    <Icon decorative icon={IconPalette} /> Theme
                  </Box>
                  <Badge as="span" size="small" variant="decorative10">
                    {theme}
                  </Badge>
                </MenuItem>
              </MenuSection>
              <MenuSeparator />
              <MenuSection
                disallowEmptySelection
                onSelectionChange={setLanguage}
                selectedKeys={language}
                selectionMode="single"
              >
                <MenuHeader>
                  <Box alignItems="center" as="span" columnGap="space30" display="flex">
                    <Icon decorative icon={IconLanguage} /> Language
                  </Box>
                  <Badge as="span" size="small" variant="decorative10">
                    {language !== "all" && language.has("English") ? "EN" : "ES"}
                  </Badge>
                </MenuHeader>
                <MenuItem id="English">English</MenuItem>
                <MenuItem id="Spanish">Spanish</MenuItem>
              </MenuSection>
              <MenuSeparator />
              <MenuItem
                id="logout"
                onAction={() => setMessage("Log out selected. This demo keeps you signed in.")}
              >
                Log out
              </MenuItem>
            </Menu>
          </Popover>
        </MenuTrigger>
      </UNSAFE_PortalProvider>
      <Text as="p" role="status">
        {message}
      </Text>
    </Box>
  );
}
