import {
  Box,
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridHead,
  DataGridHeader,
  DataGridHeaderSort,
  DataGridFoot,
  DataGridRow,
} from "@insert-ui/react";
import { useState } from "react";

const columns = ["Nombre", "Apellido", "Pa\u00eds", "Correo", "Tel\u00e9fono"];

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

export default function InternationalizationExample() {
  const [sort, setSort] = useState({ ascending: true, column: 0 });

  const sorted = users.toSorted((a, b) => {
    const comparison = (a[sort.column] ?? "").localeCompare(b[sort.column] ?? "");

    return sort.ascending ? comparison : -comparison;
  });

  return (
    <DataGrid aria-label="Usuarios" lang="es" scrollHorizontally striped>
      <DataGridHead>
        <DataGridRow>
          {columns.map((label, index) => {
            const direction =
              sort.column !== index ? "none" : sort.ascending ? "ascending" : "descending";

            return (
              <DataGridHeader aria-sort={direction === "none" ? undefined : direction} key={label}>
                <Box alignItems="center" display="flex" gap="space20">
                  {label}
                  <DataGridHeaderSort
                    direction={direction}
                    i18nAscendingLabel={"Orden ascendente por " + label}
                    i18nDescendingLabel={"Orden descendente por " + label}
                    i18nUnsortedLabel={"Sin ordenar por " + label}
                    onClick={() => setSort({ ascending: direction !== "ascending", column: index })}
                  />
                </Box>
              </DataGridHeader>
            );
          })}
        </DataGridRow>
      </DataGridHead>
      <DataGridBody>
        {sorted.map((user) => (
          <DataGridRow key={user[3]}>
            {user.map((value) => (
              <DataGridCell key={value}>{value}</DataGridCell>
            ))}
          </DataGridRow>
        ))}
      </DataGridBody>
      <DataGridFoot>
        <DataGridRow>
          {columns.map((label) => (
            <DataGridCell key={label}>{label}</DataGridCell>
          ))}
        </DataGridRow>
      </DataGridFoot>
    </DataGrid>
  );
}
