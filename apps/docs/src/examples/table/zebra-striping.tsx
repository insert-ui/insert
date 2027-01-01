import { TBody, TFoot, THead, Table, Td, Th, Tr } from "@insert-ui/react";

export default function ZebraStripingExample() {
  return (
    <Table aria-label="Agent workload with striped rows" scrollHorizontally striped>
      <THead>
        <Tr>
          <Th scope="col">Agents</Th>
          <Th scope="col">Skills</Th>
          <Th scope="col" textAlign="right">
            Tasks
          </Th>
        </Tr>
      </THead>
      <TBody>
        <Tr>
          <Th scope="row">Adam Brown</Th>
          <Td>English, French, Sales, Spanish</Td>
          <Td textAlign="right">35</Td>
        </Tr>
        <Tr>
          <Th scope="row">Adriana Lovelock</Th>
          <Td>English, French, Sales, Spanish</Td>
          <Td textAlign="right">28</Td>
        </Tr>
        <Tr>
          <Th scope="row">Amanda Cutlack</Th>
          <Td>English, French, Sales, Spanish</Td>
          <Td textAlign="right">7</Td>
        </Tr>
      </TBody>
      <TFoot>
        <Tr>
          <Th scope="row">Total tasks</Th>
          <Td />
          <Td textAlign="right">70</Td>
        </Tr>
      </TFoot>
    </Table>
  );
}
