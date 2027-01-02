import {
  Box,
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridHead,
  DataGridHeader,
  DataGridHeaderSort,
  DataGridRow,
  Input,
  Pagination,
  PaginationItems,
  PaginationArrow,
  PaginationLabel,
  Stack,
} from "@insert-ui/react";
import { useState } from "react";

const columns = ["First name", "Last name", "Country", "Email"];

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
  ["Troy", "McDermott", "Qatar", "Richmond34@hotmail.com", "(209) 774-9227 x5109"],
  ["Devyn", "Weimann", "Congo", "Matilde86@gmail.com", "652-441-1766 x377"],
  [
    "Triston",
    "Dickinson",
    "French Southern Territories",
    "Violette.Kihn97@yahoo.com",
    "939.571.3994",
  ],
  ["Maeve", "West", "Norway", "Mittie80@yahoo.com", "395.983.4598 x8023"],
  ["Tracey", "Farrell", "Macao", "Barrett72@yahoo.com", "1-805-781-6325"],
  ["Jovanny", "Mante", "Pitcairn Islands", "Fausto_Vandervort15@gmail.com", "(629) 375-5743 x726"],
  ["Fritz", "Bashirian", "France", "Magali.Harber@hotmail.com", "1-229-278-7567"],
] as const;

export default function CombinedFeaturesExample() {
  const [sort, setSort] = useState({ ascending: true, column: 0 });

  const sorted = users.toSorted((a, b) => {
    const comparison = (a[sort.column] ?? "").localeCompare(b[sort.column] ?? "");

    return sort.ascending ? comparison : -comparison;
  });

  const [phones, setPhones] = useState<Record<string, string>>({});
  const [page, setPage] = useState(1);
  const visible = sorted.slice((page - 1) * 5, page * 5);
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
              {columns.map((label, index) => {
                const direction =
                  sort.column !== index ? "none" : sort.ascending ? "ascending" : "descending";

                return (
                  <DataGridHeader
                    aria-sort={direction === "none" ? undefined : direction}
                    key={label}
                  >
                    <Box alignItems="center" display="flex" gap="space20">
                      {label}
                      <DataGridHeaderSort
                        direction={direction}
                        onClick={() =>
                          setSort({ ascending: direction !== "ascending", column: index })
                        }
                      />
                    </Box>
                  </DataGridHeader>
                );
              })}
              <DataGridHeader>Phone</DataGridHeader>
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
                {user.slice(0, 4).map((value) => (
                  <DataGridCell key={value}>{value}</DataGridCell>
                ))}
                <DataGridCell>
                  <Input
                    aria-label={"Phone for " + user[0]}
                    onChange={(event) => setPhones({ ...phones, [user[3]]: event.target.value })}
                    value={phones[user[3]] ?? user[4]}
                  />
                </DataGridCell>
              </DataGridRow>
            ))}
          </DataGridBody>
        </DataGrid>
      </Box>
      <Box role="status">{selected.size} selected</Box>
      <Pagination label="User pages">
        <PaginationItems>
          <PaginationArrow
            disabled={page === 1}
            label="Previous page"
            onClick={() => setPage(1)}
            variant="back"
          />
          <PaginationLabel>Page {page} of 2</PaginationLabel>
          <PaginationArrow
            disabled={page === 2}
            label="Next page"
            onClick={() => setPage(2)}
            variant="forward"
          />
        </PaginationItems>
      </Pagination>
    </Stack>
  );
}
