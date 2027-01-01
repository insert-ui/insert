import { TBody, THead, Table, Td, Th, Tr } from "@insert-ui/react";

export default function RowAlignmentExample() {
  return (
    <Table aria-label="Quotations" minWidth="size50" scrollHorizontally>
      <THead>
        <Tr>
          <Th scope="col" width="size20">
            Author
          </Th>
          <Th scope="col">Quote</Th>
        </Tr>
      </THead>
      <TBody>
        <Tr verticalAlign="top">
          <Th scope="row">Chinua Achebe</Th>
          <Td>
            The impatient idealist says: ‘Give me a place to stand and I shall move the earth.’ But
            such a place does not exist. We all have to stand on the earth itself and go with her at
            her pace.
          </Td>
        </Tr>
        <Tr verticalAlign="middle">
          <Th scope="row">James Baldwin</Th>
          <Td>
            Anyone who has ever struggled with poverty knows how extremely expensive it is to be
            poor.
          </Td>
        </Tr>
        <Tr verticalAlign="middle">
          <Th scope="row">Dorothy West</Th>
          <Td>To know how much there is to know is the beginning of learning to live.</Td>
        </Tr>
        <Tr verticalAlign="bottom">
          <Th scope="row">W.E.B. Du Bois</Th>
          <Td>
            Herein lies the tragedy of the age: not that men are poor—all men know something of
            poverty; not that men are wicked—who is good? Not that men are ignorant—what is truth?
            Nay, but that men know so little of men.
          </Td>
        </Tr>
      </TBody>
    </Table>
  );
}
