import { TBody, TFoot, THead, Table, Td, Th, Tr } from "@insert-ui/react";

export default function InstallationAndUsageExample() {
  return (
    <Table
      aria-label="Sample data"
      minWidth="size60"
      scrollHorizontally
      striped
      tableLayout="fixed"
      variant="default"
    >
      <THead>
        <Tr verticalAlign="middle">
          <Th scope="col" textAlign="left" width="size40">
            Column 1
          </Th>
          <Th scope="col">Column 2</Th>
        </Tr>
      </THead>
      <TBody>
        <Tr>
          <Td>Content</Td>
          <Td>Content</Td>
        </Tr>
      </TBody>
      <TFoot>
        <Tr>
          <Td>Content</Td>
          <Td>Content</Td>
        </Tr>
      </TFoot>
    </Table>
  );
}
