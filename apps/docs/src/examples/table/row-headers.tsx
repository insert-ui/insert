import { TBody, THead, Table, Td, Th, Tr } from "@insert-ui/react";

export default function RowHeadersExample() {
  return (
    <Table aria-label="User logins" scrollHorizontally>
      <THead>
        <Tr>
          <Th scope="col">User</Th>
          <Th scope="col">Email address</Th>
          <Th scope="col">Last log-in time</Th>
        </Tr>
      </THead>
      <TBody>
        <Tr>
          <Th scope="row">tamir.rice</Th>
          <Td>tamir@rice.com</Td>
          <Td>12:24:00 PDT</Td>
        </Tr>
        <Tr>
          <Th scope="row">philando.castile</Th>
          <Td>philando@castile.com</Td>
          <Td>08:24:20 PDT</Td>
        </Tr>
        <Tr>
          <Th scope="row">trayvon.martin</Th>
          <Td>trayvon@martin.com</Td>
          <Td>16:05:10 PDT</Td>
        </Tr>
        <Tr>
          <Th scope="row">breonna.taylor</Th>
          <Td>breonna@taylor.com</Td>
          <Td>13:10:28 PDT</Td>
        </Tr>
        <Tr>
          <Th scope="row">shantel.davis</Th>
          <Td>shantel@davis.com</Td>
          <Td>01:04:54 PDT</Td>
        </Tr>
        <Tr>
          <Th scope="row">walter.scott</Th>
          <Td>walter@scott.com</Td>
          <Td>08:19:10 PDT</Td>
        </Tr>
      </TBody>
    </Table>
  );
}
