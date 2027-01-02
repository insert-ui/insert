import {
  Avatar,
  Box,
  Button,
  Combobox,
  ComboboxInput,
  ComboboxListbox,
  ComboboxListboxOption,
  ComboboxPopover,
  Label,
  Menu,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
  Option,
  Popover,
  Select,
  StatusMenuBadge,
  StatusMenuItemChild,
  Text,
} from "@insert-ui/react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { useRef, useId, useState, useSyncExternalStore } from "react";

const choices = [
  { id: "ConnectivityAvailable", label: "Available" },
  { id: "ConnectivityBusy", label: "Busy" },
  { id: "ConnectivityUnavailable", label: "Unavailable" },
  { id: "ConnectivityNeutral", label: "Neutral" },
  { id: "ConnectivityOffline", label: "Offline" },
] as const;

function Availability({ disabled }: { disabled: boolean }) {
  const container = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState<(typeof choices)[number]>(choices[0]);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <MenuTrigger>
          <StatusMenuBadge
            disabled={disabled}
            i18nButtonLabel="Change availability"
            variant={current.id}
          >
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

const subscribeToNothing = () => () => {};

export default function CompareHeaders() {
  const hydrated = useSyncExternalStore(
    subscribeToNothing,
    () => true,
    () => false,
  );

  const id = useId();
  const profile = useRef<HTMLDivElement>(null);
  const [configuration, setConfiguration] = useState("Basic");
  const [message, setMessage] = useState("");
  const consoleApp = configuration === "Twilio Console";
  const segment = configuration === "Twilio Segment";

  const container = useRef<HTMLDivElement>(null);

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space40">
      <Label htmlFor={id}>Configuration</Label>
      <Select
        disabled={!hydrated}
        id={id}
        onChange={(event) => {
          setConfiguration(event.currentTarget.value);
          setMessage("");
        }}
        value={configuration}
      >
        {["Basic", "Twilio Flex", "Twilio Console", "Twilio Segment"].map((name) => (
          <Option key={name} value={name}>
            {name}
          </Option>
        ))}
      </Select>
      <Box
        alignItems="center"
        as="header"
        backgroundColor="colorBackgroundWeak"
        display="flex"
        flexWrap="wrap"
        gap="space50"
        id={id + "-header"}
        marginTop="space50"
        minHeight="sizeTopbar"
        padding="space40"
        position="sticky"
        top="0"
        zIndex="zIndex10"
      >
        <Box
          alignItems="center"
          display="flex"
          flexGrow={1}
          flexWrap="wrap"
          gap="space40"
          justifyContent="flex-start"
          minWidth="size0"
        >
          {consoleApp || segment ? (
            <>
              <Box minWidth="size0">
                <Select
                  aria-label={segment ? "Workspace" : "Account"}
                  id={id + "-account"}
                  key={configuration}
                >
                  {(segment
                    ? ["My Workspace", "Second workspace", "Third workspace"]
                    : ["Owl Telehealth", "Owl Health Demo", "Owl Subway"]
                  ).map((name) => (
                    <Option key={name} value={name}>
                      {name}
                    </Option>
                  ))}
                </Select>
              </Box>
              {consoleApp && <Text as="span">Trial: $15.99</Text>}
              <Button
                disabled={!hydrated}
                onPress={() => setMessage("Choose a paid plan to upgrade.")}
                size="small"
              >
                Upgrade
              </Button>
            </>
          ) : (
            <>
              <Availability disabled={!hydrated} />
              <Text as="span">3h 50min</Text>
            </>
          )}
        </Box>
        <Box
          alignItems="center"
          display="flex"
          flexGrow={1}
          flexWrap="wrap"
          gap="space40"
          justifyContent="flex-end"
          minWidth="size0"
        >
          {(consoleApp || segment) && (
            <Box minWidth="size0" ref={container}>
              <UNSAFE_PortalProvider getContainer={() => container.current}>
                <Combobox allowsCustomValue aria-label="Search application">
                  <ComboboxInput placeholder="Search" />
                  <ComboboxPopover>
                    <ComboboxListbox>
                      {["Settings", "Support"].map((option) => (
                        <ComboboxListboxOption id={option} key={option}>
                          {option}
                        </ComboboxListboxOption>
                      ))}
                    </ComboboxListbox>
                  </ComboboxPopover>
                </Combobox>
              </UNSAFE_PortalProvider>
            </Box>
          )}
          {consoleApp && (
            <>
              <Button
                disabled={!hydrated}
                onPress={() => setMessage("Manage users and API keys.")}
                variant="link"
              >
                Account
              </Button>
              <Button
                disabled={!hydrated}
                onPress={() => setMessage("View payment history and usage.")}
                variant="link"
              >
                Billing
              </Button>
            </>
          )}
          <Button
            disabled={!hydrated}
            onPress={() => setMessage("Support center and developer docs")}
            variant="link"
          >
            Support
          </Button>
          {configuration === "Twilio Flex" && (
            <Button
              disabled={!hydrated}
              onPress={() => setMessage("No errors in the debugger.")}
              variant="link"
            >
              Debugger
            </Button>
          )}
          {segment && (
            <Button
              disabled={!hydrated}
              onPress={() => setMessage("No new notifications.")}
              variant="link"
            >
              Notifications
            </Button>
          )}
          <Box minWidth="size0">
            <Select aria-label="Product" id={id + "-product"}>
              {["Twilio", "Segment", "Flex", "SendGrid", "Console Admin"].map((product) => (
                <Option key={product} value={product}>
                  {product}
                </Option>
              ))}
            </Select>
          </Box>
          <Box ref={profile}>
            <UNSAFE_PortalProvider getContainer={() => profile.current}>
              <MenuTrigger>
                <Button
                  aria-label="Profile for Alex Chen"
                  disabled={!hydrated}
                  size="reset"
                  variant="reset"
                >
                  <Avatar aria-hidden="true" name="Alex Chen" size="sizeIcon40" />
                </Button>
                <Popover placement="bottom end">
                  <Menu aria-label="Profile actions" style={{ maxHeight: "inherit" }}>
                    <MenuItem
                      id="settings"
                      onAction={() => setMessage("Manage your name and email address.")}
                    >
                      User settings
                    </MenuItem>
                    <MenuItem href="/profile-menu" id="guide">
                      Profile menu guide
                    </MenuItem>
                    <MenuSeparator />
                    <MenuItem
                      id="theme"
                      onAction={() => setMessage("Choose a theme in user settings.")}
                    >
                      Theme
                    </MenuItem>
                    <MenuItem
                      id="language"
                      onAction={() => setMessage("Choose a language in user settings.")}
                    >
                      Language
                    </MenuItem>
                    <MenuSeparator />
                    <MenuItem
                      id="logout"
                      onAction={() =>
                        setMessage("Log out selected. This demo keeps you signed in.")
                      }
                    >
                      Log out
                    </MenuItem>
                  </Menu>
                </Popover>
              </MenuTrigger>
            </UNSAFE_PortalProvider>
          </Box>
        </Box>
      </Box>
      <Text as="p" marginTop="space40" role="status">
        {message}
      </Text>
    </Box>
  );
}
