import {
  Box,
  DataGrid,
  DataGridHead,
  DataGridBody,
  DataGridHeader,
  DataGridHeaderSort,
  DataGridRow,
  DataGridCell,
  DataGridFoot,
  Input,
  type DataGridProps,
  type SortDirection,
} from "@insert-ui/react";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Data Grid" });

const agents = ["Ada", "Jules", "Lee", "Imani", "Diego", "Noor", "Val"];

function Directory(props: Omit<DataGridProps, "children" | "aria-label">) {
  const [direction, setDirection] = useState<SortDirection>("none");
  const [selected, setSelected] = useState("Lee");

  const sorted =
    direction === "none"
      ? agents
      : agents.toSorted((a, b) =>
          direction === "ascending" ? a.localeCompare(b) : b.localeCompare(a),
        );

  return (
    <DataGrid aria-label="Agents" {...props}>
      <DataGridHead stickyHeader>
        <DataGridRow>
          <DataGridHeader aria-sort={direction}>
            <Box alignItems="center" display="flex" gap="space20">
              Agent
              <DataGridHeaderSort
                direction={direction}
                onClick={() => setDirection(direction === "ascending" ? "descending" : "ascending")}
              />
            </Box>
          </DataGridHeader>
          <DataGridHeader>Extension</DataGridHeader>
          <DataGridHeader>On call</DataGridHeader>
        </DataGridRow>
      </DataGridHead>
      <DataGridBody>
        {sorted.map((agent) => (
          <DataGridRow key={agent} selected={selected === agent}>
            <DataGridCell as="th" scope="row">
              {agent}
            </DataGridCell>
            <DataGridCell>
              <Input
                aria-label={"Extension for " + agent}
                defaultValue={100 + agents.indexOf(agent)}
              />
            </DataGridCell>
            <DataGridCell>
              <input
                aria-label={"On call for " + agent}
                checked={selected === agent}
                onChange={(event) => setSelected(event.target.checked ? agent : "")}
                type="checkbox"
              />
            </DataGridCell>
          </DataGridRow>
        ))}
      </DataGridBody>
      <DataGridFoot>
        <DataGridRow>
          <DataGridCell colSpan={3}>{agents.length} agents</DataGridCell>
        </DataGridRow>
      </DataGridFoot>
    </DataGrid>
  );
}

export const Default = meta.story({ render: () => <Directory /> });

export const Borderless = meta.story({
  render: () => <Directory striped tableLayout="fixed" variant="borderless" />,
});

export const StickyHeader = meta.story({
  render: () => (
    <Box aria-label="On call" maxHeight="size30" overflow="auto" role="region">
      <Directory minWidth="size50" />
    </Box>
  ),
});

export const RightToLeft = meta.story({
  render: () => <Directory dir="rtl" minWidth="size80" noWrap scrollHorizontally />,
});

export const Custom = meta.story({
  render: () => (
    <DataGrid aria-label="Queues" borderColor="colorBorderStrong" role="treegrid">
      <DataGridHead backgroundColor="colorBackgroundPrimaryWeakest">
        <DataGridRow>
          <DataGridHeader>Queue</DataGridHeader>
          <DataGridHeader textAlign="right">Calls</DataGridHeader>
        </DataGridRow>
      </DataGridHead>
      <DataGridBody>
        <DataGridRow aria-expanded="true" aria-level={1}>
          <DataGridCell as="th" scope="row">
            Sales
          </DataGridCell>
          <DataGridCell textAlign="right">42</DataGridCell>
        </DataGridRow>
        <DataGridRow aria-level={2}>
          <DataGridCell paddingInlineStart={["space60", "space90"]}>New orders</DataGridCell>
          <DataGridCell textAlign="right">42</DataGridCell>
        </DataGridRow>
      </DataGridBody>
    </DataGrid>
  ),
});
