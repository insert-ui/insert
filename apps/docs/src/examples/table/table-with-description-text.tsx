import { TBody, THead, Table, Td, Text, Th, Tr } from "@insert-ui/react";

export default function TableWithDescriptionTextExample() {
  return (
    <Table aria-label="Agent workload with email addresses" scrollHorizontally>
      <THead>
        <Tr>
          <Th scope="col">User</Th>
          <Th scope="col">Skills</Th>
          <Th scope="col" textAlign="right">
            Tasks
          </Th>
        </Tr>
      </THead>
      <TBody>
        <Tr>
          <Th scope="row">
            <Text as="span">Adam Brown</Text>
            <Text as="p" color="colorTextWeak" fontSize="fontSize20" fontWeight="fontWeightNormal">
              adam@brown.com
            </Text>
          </Th>
          <Td>English, French, Sales, Spanish</Td>
          <Td textAlign="right">35</Td>
        </Tr>
        <Tr>
          <Th scope="row">
            <Text as="span">Adriana Lovelock</Text>
            <Text as="p" color="colorTextWeak" fontSize="fontSize20" fontWeight="fontWeightNormal">
              adriana@lovelock.com
            </Text>
          </Th>
          <Td>English, French, Sales, Spanish</Td>
          <Td textAlign="right">28</Td>
        </Tr>
        <Tr>
          <Th scope="row">
            <Text as="span">Amanda Cutlack</Text>
            <Text as="p" color="colorTextWeak" fontSize="fontSize20" fontWeight="fontWeightNormal">
              amanda@cutlack.com
            </Text>
          </Th>
          <Td>English, French, Sales, Spanish</Td>
          <Td textAlign="right">7</Td>
        </Tr>
      </TBody>
    </Table>
  );
}
