import {
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridHead,
  DataGridHeader,
  DataGridFoot,
  DataGridRow,
  ScreenReaderOnly,
  SkeletonLoader,
} from "@insert-ui/react";

const columns = ["First name", "Last name", "Country", "Email", "Phone"];

export default function DataGridInALoadingStateExample() {
  return (
    <>
      <ScreenReaderOnly role="status">Loading users</ScreenReaderOnly>
      <DataGrid aria-busy="true" aria-label="Loading user information" scrollHorizontally>
        <DataGridHead>
          <DataGridRow>
            {columns.map((label) => (
              <DataGridHeader key={label}>{label}</DataGridHeader>
            ))}
          </DataGridRow>
        </DataGridHead>
        <DataGridBody>
          {[1, 2, 3].map((id) => (
            <DataGridRow key={id}>
              {columns.map((label) => (
                <DataGridCell key={label}>
                  <SkeletonLoader
                    aria-hidden="true"
                    width={label === "Email" ? "size20" : "size10"}
                  />
                </DataGridCell>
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
    </>
  );
}
