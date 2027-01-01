import { Box, Table, TBody, Td, TFoot, Th, THead, Tr, type TableProps } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Table" });

function Workload(props: Omit<TableProps, "children">) {
  return (
    <Table aria-label="Open tasks" {...props}>
      <THead>
        <Tr>
          <Th scope="col">Agent</Th>
          <Th scope="col">Skills</Th>
          <Th scope="col" textAlign="right">
            Tasks
          </Th>
        </Tr>
      </THead>
      <TBody>
        <Tr verticalAlign="top">
          <Th scope="row">Adam Brown</Th>
          <Td>English, French, Sales, Spanish</Td>
          <Td textAlign="right">35</Td>
        </Tr>
        <Tr>
          <Th scope="row">Adriana Lovelock</Th>
          <Td>French, Spanish</Td>
          <Td textAlign="right">28</Td>
        </Tr>
        <Tr verticalAlign="bottom">
          <Th scope="row">Amanda Cutlack</Th>
          <Td>English, French, Sales, Spanish</Td>
          <Td textAlign="right">7</Td>
        </Tr>
      </TBody>
      <TFoot>
        <Tr>
          <Th colSpan={2} scope="row">
            Total tasks
          </Th>
          <Td textAlign="right">70</Td>
        </Tr>
      </TFoot>
    </Table>
  );
}

export const Default = meta.story({ render: () => <Workload /> });

export const Borderless = meta.story({
  render: () => <Workload striped tableLayout="fixed" variant="borderless" />,
});

export const Actionable = meta.story({ render: () => <Workload isActionable striped /> });

export const HorizontalScroll = meta.story({
  render: () => (
    <Box maxWidth="size30">
      <Workload noWrap scrollHorizontally />
    </Box>
  ),
});

export const StickyHeader = meta.story({
  render: () => (
    <Box
      aria-label="Recent messages"
      maxHeight="size20"
      maxWidth="size30"
      overflow="auto"
      role="region"
      tabIndex={0}
    >
      <Table aria-label="Delivery log" minWidth="size50" tableLayout="fixed">
        <THead stickyHeader>
          <Tr>
            <Th scope="col" width="size10">
              Time
            </Th>
            <Th scope="col">Message SID</Th>
          </Tr>
        </THead>
        <TBody>
          {Array.from({ length: 12 }, (_, i) => (
            <Tr key={i}>
              <Th scope="row">16:{24 + i}</Th>
              <Td>SM0yc4mxi6cn4z13bte7qmflc2drc85mlp{i}</Td>
            </Tr>
          ))}
        </TBody>
      </Table>
    </Box>
  ),
});

export const Custom = meta.story({
  render: () => (
    <Table
      aria-label="Campaign results"
      borderColor="colorBorderStrong"
      borderWidth="borderWidth20"
      variant="borderless"
    >
      <THead backgroundColor="colorBackgroundPrimaryWeakest" stickyHeader top="0">
        <Tr>
          <Th scope="col" textAlign="center">
            Campaign
          </Th>
          <Th scope="col" textAlign="right">
            Opens
          </Th>
        </Tr>
      </THead>
      <TBody backgroundColor="colorBackgroundBody">
        <Tr _hover={{ backgroundColor: "colorBackgroundWeak" }}>
          <Th scope="row" textAlign="center">
            Welcome
          </Th>
          <Td padding={["space30", "space50"]} textAlign="right" whiteSpace="nowrap">
            1,240
          </Td>
        </Tr>
      </TBody>
    </Table>
  ),
});
