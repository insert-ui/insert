import { Box, TBody, TFoot, THead, Table, Td, Th, Tr } from "@insert-ui/react";

export default function TableWithStickyHeaderExample() {
  return (
    <Box aria-label="Agent workload" maxHeight="size50" overflow="auto" role="region" tabIndex={0}>
      <Table aria-label="Agent workload" minWidth="size50" tableLayout="fixed">
        <THead stickyHeader top="0">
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
          <Tr>
            <Th scope="row">Sofie Korneliya</Th>
            <Td>English, French, Sales, Spanish</Td>
            <Td textAlign="right">47</Td>
          </Tr>
          <Tr>
            <Th scope="row">Gerarda Che</Th>
            <Td>English, French, Sales, Spanish</Td>
            <Td textAlign="right">2</Td>
          </Tr>
          <Tr>
            <Th scope="row">Natalia Hiroshi</Th>
            <Td>English, French, Sales, Spanish</Td>
            <Td textAlign="right">9</Td>
          </Tr>
          <Tr>
            <Th scope="row">Gaël Kambiz</Th>
            <Td>English, French, Sales, Spanish</Td>
            <Td textAlign="right">18</Td>
          </Tr>
          <Tr>
            <Th scope="row">Amelina Muriel</Th>
            <Td>English, French, Sales, Spanish</Td>
            <Td textAlign="right">29</Td>
          </Tr>
          <Tr>
            <Th scope="row">Luisa Hipólito</Th>
            <Td>English, French</Td>
            <Td textAlign="right">9</Td>
          </Tr>
          <Tr>
            <Th scope="row">Machteld Vašek</Th>
            <Td>English, Spanish</Td>
            <Td textAlign="right">18</Td>
          </Tr>
          <Tr>
            <Th scope="row">Cayetano Helmuth</Th>
            <Td>French</Td>
            <Td textAlign="right">29</Td>
          </Tr>
        </TBody>
        <TFoot>
          <Tr>
            <Th scope="row">Total tasks</Th>
            <Td />
            <Td textAlign="right">231</Td>
          </Tr>
        </TFoot>
      </Table>
    </Box>
  );
}
