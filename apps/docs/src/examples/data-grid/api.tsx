import {
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridHead,
  DataGridHeader,
  DataGridFoot,
  DataGridRow,
} from "@insert-ui/react";

const columns = ["First name", "Last name", "Country", "Email", "Phone"];

const users = [
  ["Devyn", "Weimann", "Congo", "Matilde86@gmail.com", "652-441-1766 x377"],
  ["Fritz", "Bashirian", "France", "Magali.Harber@hotmail.com", "1-229-278-7567"],
  ["Jovanny", "Mante", "Pitcairn Islands", "Fausto_Vandervort15@gmail.com", "(629) 375-5743 x726"],
] as const;

export default function ApiExample() {
  return (
    <DataGrid aria-label="User information" scrollHorizontally striped>
      <DataGridHead>
        <DataGridRow>
          {columns.map((label) => (
            <DataGridHeader key={label}>{label}</DataGridHeader>
          ))}
        </DataGridRow>
      </DataGridHead>
      <DataGridBody>
        {users.map((user) => (
          <DataGridRow key={user[3]}>
            {user.map((value) => (
              <DataGridCell key={value}>{value}</DataGridCell>
            ))}
          </DataGridRow>
        ))}
      </DataGridBody>
      <DataGridFoot>
        <DataGridRow>
          {users[0].map((value) => (
            <DataGridCell key={value}>{value}</DataGridCell>
          ))}
        </DataGridRow>
      </DataGridFoot>
    </DataGrid>
  );
}
