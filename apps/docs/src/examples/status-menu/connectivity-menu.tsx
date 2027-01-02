import {
  Box,
  Menu,
  MenuTrigger,
  MenuItem,
  Popover,
  StatusMenuBadge,
  StatusMenuItemChild,
} from "@insert-ui/react";
import { useRef, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

const choices = [
  { id: "ConnectivityAvailable", label: "Available" },
  { id: "ConnectivityBusy", label: "Busy" },
  { id: "ConnectivityUnavailable", label: "Unavailable" },
  { id: "ConnectivityNeutral", label: "Neutral" },
  { id: "ConnectivityOffline", label: "Offline" },
] as const;

export default function Example() {
  const container = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<(typeof choices)[number]>(choices[0]);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <MenuTrigger>
          <StatusMenuBadge i18nButtonLabel="Change availability" variant={current.id}>
            {current.label}
          </StatusMenuBadge>
          <Popover>
            <Menu
              disallowEmptySelection
              onSelectionChange={(keys) => {
                const selected = choices.find((choice) => keys !== "all" && keys.has(choice.id));

                if (selected) {
                  setCurrent(selected);
                }
              }}
              selectedKeys={[current.id]}
              selectionMode="single"
            >
              {choices.map(({ id, label }) => (
                <MenuItem id={id} key={id} textValue={label}>
                  <StatusMenuItemChild variant={id}>{label}</StatusMenuItemChild>
                </MenuItem>
              ))}
            </Menu>
          </Popover>
        </MenuTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
