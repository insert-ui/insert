import { Popover } from "react-aria-components/Popover";
import { Box, Menu, MenuBadge, MenuItem, MenuTrigger } from "@insert-ui/react";
import { useRef, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function Example() {
  const container = useRef<HTMLDivElement>(null);
  const [account, setAccount] = useState("Account name");

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <MenuTrigger>
          <MenuBadge i18nButtonLabel="Change account" variant="decorative10">
            {account}
          </MenuBadge>
          <Popover>
            <Menu aria-label="Accounts">
              {["Account one", "Account two", "Account three"].map((name) => (
                <MenuItem key={name} onAction={() => setAccount(name)}>
                  {name}
                </MenuItem>
              ))}
            </Menu>
          </Popover>
        </MenuTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
