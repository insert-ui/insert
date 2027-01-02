import {
  Box,
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridHead,
  DataGridHeader,
  DataGridRow,
  Stack,
} from "@insert-ui/react";
import { useState } from "react";

const columns = ["First name", "Last name", "Country", "Email", "Phone"];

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

export default function DataGridWithSelectableRowsExample() {
  const visible = users;
  const [selected, setSelected] = useState(new Set<string>());
  const all = visible.every((user) => selected.has(user[3]));
  const some = visible.some((user) => selected.has(user[3]));

  function select(emails: Array<string>, checked: boolean) {
    const next = new Set(selected);

    for (const email of emails) {
      if (checked) {
        next.add(email);
      } else {
        next.delete(email);
      }
    }

    setSelected(next);
  }

  return (
    <Stack gap="space40" orientation="vertical">
      <Box aria-label="Select users to promote" role="group">
        <DataGrid
          aria-label="Users"
          aria-multiselectable="true"
          minWidth="size70"
          scrollHorizontally
          striped
        >
          <DataGridHead>
            <DataGridRow>
              <DataGridHeader width="size10">
                <input
                  aria-label="Select all visible users"
                  checked={all}
                  onChange={(event) =>
                    select(
                      visible.map((user) => user[3]),
                      event.target.checked,
                    )
                  }
                  ref={(node) => {
                    if (node) {
                      node.indeterminate = some && !all;
                    }
                  }}
                  type="checkbox"
                />
              </DataGridHeader>
              {columns.map((label) => (
                <DataGridHeader key={label}>{label}</DataGridHeader>
              ))}
            </DataGridRow>
          </DataGridHead>
          <DataGridBody>
            {visible.map((user) => (
              <DataGridRow key={user[3]} selected={selected.has(user[3])}>
                <DataGridCell>
                  <input
                    aria-label={"Select " + user[0]}
                    checked={selected.has(user[3])}
                    onChange={(event) => select([user[3]], event.target.checked)}
                    type="checkbox"
                  />
                </DataGridCell>
                {user.map((value) => (
                  <DataGridCell key={value}>{value}</DataGridCell>
                ))}
              </DataGridRow>
            ))}
          </DataGridBody>
        </DataGrid>
      </Box>
      <Box role="status">{selected.size} selected</Box>
    </Stack>
  );
}
