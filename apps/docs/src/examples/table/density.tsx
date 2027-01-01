import { TBody, THead, Table, Td, Text, Th, Tr } from "@insert-ui/react";

export default function DensityExample() {
  return (
    <Table aria-label="Compact message log" noWrap scrollHorizontally>
      <THead>
        <Tr>
          <Th scope="col">Date</Th>
          <Th scope="col">SID</Th>
          <Th scope="col">From</Th>
        </Tr>
      </THead>
      <TBody>
        <Tr>
          <Td>16:24:28 PDT 2020-09-17</Td>
          <Td>
            <Text as="span" fontFamily="fontFamilyCode">
              SM0yc4mxi6cn4z13bte7qmflc2drc85mlp
            </Text>
          </Td>
          <Td>(602) 609-6747</Td>
        </Tr>
        <Tr>
          <Td whiteSpace="normal">16:24:28 PDT 2020-09-17</Td>
          <Td>
            <Text as="span" fontFamily="fontFamilyCode">
              SMl29llgoihx286uhxfb0yc5n0sg391x5n
            </Text>
          </Td>
          <Td>(602) 609-6747</Td>
        </Tr>
        <Tr>
          <Td>16:24:28 PDT 2020-09-17</Td>
          <Td>
            <Text as="span" fontFamily="fontFamilyCode">
              SMxarke3v30fv17hauqn86a7nhgm3b5d87
            </Text>
          </Td>
          <Td>(602) 609-6747</Td>
        </Tr>
      </TBody>
    </Table>
  );
}
