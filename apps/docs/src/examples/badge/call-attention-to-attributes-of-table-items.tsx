import { Badge, Table, THead, TBody, Th, Td, Tr, Text } from "@insert-ui/react";

export default function CallAttentionToAttributesOfTableItemsExample() {
  return (
    <Table aria-label="Call history" scrollHorizontally>
      <THead>
        <Tr>
          <Th scope="col">Call SID</Th>
          <Th scope="col">Direction</Th>
          <Th scope="col">Date</Th>
        </Tr>
      </THead>
      <TBody>
        <Tr>
          <Td>
            <Text as="span" fontFamily="fontFamilyCode">
              CA0yc4mxi6cn4z13bte7qmflc2drc85mlp
            </Text>
          </Td>
          <Td>
            <Badge as="span" variant="decorative20">
              Inbound
            </Badge>
          </Td>
          <Td>2020-09-17, 16:24:28 PDT</Td>
        </Tr>
        <Tr>
          <Td>
            <Text as="span" fontFamily="fontFamilyCode">
              CA0yc4mxi6cn4z13bte7qmflc2drc85mlp
            </Text>
          </Td>
          <Td>
            <Badge as="span" variant="decorative40">
              Outbound
            </Badge>
          </Td>
          <Td>2020-09-17, 16:24:28 PDT</Td>
        </Tr>
        <Tr>
          <Td>
            <Text as="span" fontFamily="fontFamilyCode">
              CA0yc4mxi6cn4z13bte7qmflc2drc85mlp
            </Text>
          </Td>
          <Td>
            <Badge as="span" variant="decorative40">
              Outbound
            </Badge>
          </Td>
          <Td>2020-09-17, 16:24:28 PDT</Td>
        </Tr>
        <Tr>
          <Td>
            <Text as="span" fontFamily="fontFamilyCode">
              CA0yc4mxi6cn4z13bte7qmflc2drc85mlp
            </Text>
          </Td>
          <Td>
            <Badge as="span" variant="decorative20">
              Inbound
            </Badge>
          </Td>
          <Td>2020-09-17, 16:24:28 PDT</Td>
        </Tr>
      </TBody>
    </Table>
  );
}
