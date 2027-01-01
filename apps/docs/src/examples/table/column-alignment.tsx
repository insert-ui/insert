import { TBody, THead, Table, Td, Th, Tr } from "@insert-ui/react";

export default function ColumnAlignmentExample() {
  return (
    <Table aria-label="Names" scrollHorizontally>
      <THead>
        <Tr>
          <Th scope="col">First name</Th>
          <Th scope="col" textAlign="right">
            Last name
          </Th>
        </Tr>
      </THead>
      <TBody>
        <Tr>
          <Td>Tamir</Td>
          <Td textAlign="right">Rice</Td>
        </Tr>
        <Tr>
          <Td>Philando</Td>
          <Td textAlign="right">Castile</Td>
        </Tr>
        <Tr>
          <Td>Trayvon</Td>
          <Td textAlign="right">Martin</Td>
        </Tr>
        <Tr>
          <Td>Breonna</Td>
          <Td textAlign="right">Taylor</Td>
        </Tr>
        <Tr>
          <Td>Shantel</Td>
          <Td textAlign="right">Davis</Td>
        </Tr>
        <Tr>
          <Td>Walter</Td>
          <Td textAlign="right">Scott</Td>
        </Tr>
      </TBody>
    </Table>
  );
}
