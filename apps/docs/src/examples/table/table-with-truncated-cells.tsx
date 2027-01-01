import { Anchor, Box, TBody, THead, Table, Td, Th, Tr } from "@insert-ui/react";

export default function TableWithTruncatedCellsExample() {
  return (
    <Table aria-label="Agent profiles" tableLayout="fixed">
      <THead>
        <Tr>
          <Th scope="col">Agents</Th>
          <Th scope="col">Skills</Th>
          <Th scope="col">Profile URL</Th>
        </Tr>
      </THead>
      <TBody>
        <Tr>
          <Th scope="row">Adam Brown</Th>
          <Td>English, French, Sales, Spanish</Td>
          <Td>
            <Box
              overflow="hidden"
              textOverflow="ellipsis"
              title="Learn more about Paste"
              whiteSpace="nowrap"
            >
              <Anchor href="https://paste.twilio.design/introduction/about-paste">
                https://paste.twilio.design/introduction/about-paste
              </Anchor>
            </Box>
          </Td>
        </Tr>
        <Tr>
          <Th scope="row">Adriana Lovelock</Th>
          <Td>English, French, Sales, Spanish</Td>
          <Td>
            <Box
              overflow="hidden"
              textOverflow="ellipsis"
              title="Learn more about Paste"
              whiteSpace="nowrap"
            >
              <Anchor href="https://paste.twilio.design/introduction/about-paste">
                https://paste.twilio.design/introduction/about-paste
              </Anchor>
            </Box>
          </Td>
        </Tr>
        <Tr>
          <Th scope="row">Amanda Cutlack</Th>
          <Td>English, French, Sales, Spanish</Td>
          <Td>
            <Box
              overflow="hidden"
              textOverflow="ellipsis"
              title="Learn more about Paste"
              whiteSpace="nowrap"
            >
              <Anchor href="https://paste.twilio.design/introduction/about-paste">
                https://paste.twilio.design/introduction/about-paste
              </Anchor>
            </Box>
          </Td>
        </Tr>
      </TBody>
    </Table>
  );
}
