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
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Status Menu" });

const processChoices = [
  { id: "ProcessSuccess", label: "Complete" },
  { id: "ProcessNeutral", label: "In review" },
  { id: "ProcessWarning", label: "Needs attention" },
  { id: "ProcessError", label: "Rejected" },
  { id: "ProcessInProgress", label: "In progress" },
  { id: "ProcessDisabled", label: "Paused" },
  { id: "ProcessDraft", label: "Draft" },
] as const;

const availabilityChoices = [
  { id: "ConnectivityAvailable", label: "Available" },
  { id: "ConnectivityBusy", label: "Busy" },
  { id: "ConnectivityUnavailable", label: "Unavailable" },
  { id: "ConnectivityNeutral", label: "Neutral" },
  { id: "ConnectivityOffline", label: "Offline" },
] as const;

function Example({
  choices,
  label,
}: {
  choices: typeof processChoices | typeof availabilityChoices;
  label: string;
}) {
  const container = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<(typeof choices)[number]>(choices[0]);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <MenuTrigger>
          <StatusMenuBadge i18nButtonLabel={label} variant={current.id}>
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

export const Process = meta.story({
  render: () => <Example choices={processChoices} label="Change process status" />,
});

export const Connectivity = meta.story({
  render: () => <Example choices={availabilityChoices} label="Change availability" />,
});

export const Disabled = meta.story({
  render: () => (
    <StatusMenuBadge
      disabled
      i18nButtonLabel="Cambiar disponibilidad"
      variant="ConnectivityOffline"
    >
      Sin conexión
    </StatusMenuBadge>
  ),
});
