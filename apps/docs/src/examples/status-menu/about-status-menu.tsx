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
  { id: "ProcessSuccess", label: "Complete" },
  { id: "ProcessNeutral", label: "In review" },
  { id: "ProcessWarning", label: "Needs attention" },
  { id: "ProcessError", label: "Rejected" },
  { id: "ProcessInProgress", label: "In progress" },
  { id: "ProcessDisabled", label: "Paused" },
  { id: "ProcessDraft", label: "Draft" },
] as const;

export default function Example() {
  const container = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<(typeof choices)[number]>(choices[0]);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <MenuTrigger>
          <StatusMenuBadge i18nButtonLabel="Change process status" variant={current.id}>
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
