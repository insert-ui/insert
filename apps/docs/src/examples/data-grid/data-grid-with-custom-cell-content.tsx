import {
  Box,
  Button,
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridHead,
  DataGridHeader,
  DataGridRow,
  Input,
  Option,
  Select,
} from "@insert-ui/react";
import { Menu, MenuItem, MenuTrigger } from "react-aria-components/Menu";
import { Popover } from "react-aria-components/Popover";
import { useState } from "react";

const columns = ["First name", "Last name", "Country", "Email", "Phone", "Actions"];

const users = [
  ["Lottie", "Hintz", "Republic of Korea", "John.Zulauf@gmail.com", "1-652-451-4330"],
  [
    "Paige",
    "Kshlerin",
    "British Indian Ocean Territory (Chagos Archipelago)",
    "Natalie.Klein@yahoo.com",
    "668.667.3238 x27714",
  ],
  ["Kadin", "Will", "Haiti", "Ora_Bartoletti@yahoo.com", "446.666.1937 x759"],
] as const;

export default function DataGridWithCustomCellContentExample() {
  const [action, setAction] = useState("");

  return (
    <>
      <DataGrid aria-label="User list" minWidth="size90" scrollHorizontally striped>
        <DataGridHead>
          <DataGridRow>
            {columns.map((label) => (
              <DataGridHeader key={label}>{label}</DataGridHeader>
            ))}
          </DataGridRow>
        </DataGridHead>
        <DataGridBody>
          {users.map(([first, last, country, email]) => (
            <DataGridRow key={email}>
              <DataGridCell>
                <Input aria-label={"First name for " + email} defaultValue={first} />
              </DataGridCell>
              <DataGridCell>
                <Input aria-label={"Last name for " + email} defaultValue={last} />
              </DataGridCell>
              <DataGridCell>{country}</DataGridCell>
              <DataGridCell>{email}</DataGridCell>
              <DataGridCell>
                <Select aria-label={"Phone for " + email} defaultValue="dogs">
                  <Option value="cats">(415) 555-CATS</Option>
                  <Option value="dogs">(415) 555-DOGS</Option>
                  <Option value="mice">(415) 555-MICE</Option>
                </Select>
              </DataGridCell>
              <DataGridCell>
                <MenuTrigger>
                  <Button aria-label={"Options for " + email} size="small" variant="secondary">
                    Options
                  </Button>
                  <Popover>
                    <Box
                      backgroundColor="colorBackgroundBody"
                      boxShadow="shadowBorder"
                      color="colorText"
                      padding="space40"
                    >
                      <Menu
                        aria-label="Preferences"
                        onAction={(key) => setAction(String(key) + " for " + email)}
                      >
                        <MenuItem id="Settings">Settings</MenuItem>
                        <MenuItem isDisabled>Extensions</MenuItem>
                        <MenuItem id="Keyboard shortcuts">Keyboard shortcuts</MenuItem>
                      </Menu>
                    </Box>
                  </Popover>
                </MenuTrigger>
              </DataGridCell>
            </DataGridRow>
          ))}
        </DataGridBody>
      </DataGrid>
      <Box role="status">{action}</Box>
    </>
  );
}
