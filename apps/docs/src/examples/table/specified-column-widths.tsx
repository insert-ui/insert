import { TBody, THead, Table, Td, Th, Tr } from "@insert-ui/react";

export default function SpecifiedColumnWidthExample() {
  return (
    <Table aria-label="Names with a fixed first column" scrollHorizontally>
      <THead>
        <Tr>
          <Th scope="col" width="size20">
            First name
          </Th>
          <Th scope="col">Last name</Th>
        </Tr>
      </THead>
      <TBody>
        <Tr>
          <Td>Tamir</Td>
          <Td>Rice</Td>
        </Tr>
        <Tr>
          <Td>Philando</Td>
          <Td>Castile</Td>
        </Tr>
        <Tr>
          <Td>Trayvon</Td>
          <Td>Martin</Td>
        </Tr>
        <Tr>
          <Td>Breonna</Td>
          <Td>Taylor</Td>
        </Tr>
        <Tr>
          <Td>Shantel</Td>
          <Td>Davis</Td>
        </Tr>
        <Tr>
          <Td>Walter</Td>
          <Td>Scott</Td>
        </Tr>
      </TBody>
    </Table>
  );
}
