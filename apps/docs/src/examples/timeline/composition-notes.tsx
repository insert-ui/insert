import {
  Anchor,
  Box,
  Paragraph,
  TBody,
  THead,
  Table,
  Td,
  Text,
  Th,
  Timeline,
  TimelineItem,
  Tr,
} from "@insert-ui/react";

export default function CompositionNotesExample() {
  return (
    <Timeline>
      <TimelineItem timestamp="August 24, 2024" title="Message sent">
        <Box marginTop="space20">
          <Paragraph marginBottom="space0">The message reached these channels:</Paragraph>
          <Box marginTop="space30">
            <Table aria-label="Delivery channels" id="delivery-channels" scrollHorizontally>
              <THead>
                <Tr>
                  <Th scope="col">Channel Name</Th>
                  <Th scope="col">Status</Th>
                </Tr>
              </THead>
              <TBody>
                <Tr>
                  <Td>Customer Updates</Td>
                  <Td>
                    <Text
                      as="span"
                      color="colorTextSuccess"
                      fontSize="fontSize20"
                      fontWeight="fontWeightSemibold"
                    >
                      Sent
                    </Text>
                  </Td>
                </Tr>
                <Tr>
                  <Td>Special Promotions</Td>
                  <Td>
                    <Text
                      as="span"
                      color="colorTextSuccess"
                      fontSize="fontSize20"
                      fontWeight="fontWeightSemibold"
                    >
                      Sent
                    </Text>
                  </Td>
                </Tr>
              </TBody>
            </Table>
          </Box>
        </Box>
      </TimelineItem>
      <TimelineItem timestamp="August 22, 2024" title="Message scheduled">
        <Box marginTop="space10">
          <Paragraph marginBottom="space0">The message has been scheduled for delivery.</Paragraph>
          <Anchor display="block" href="#delivery-channels" marginTop="space50">
            View scheduled message delivery
          </Anchor>
        </Box>
      </TimelineItem>
      <TimelineItem timestamp="August 20, 2024" title="Message created">
        <Box marginTop="space20">
          <Text
            as="span"
            color="colorTextSuccess"
            fontSize="fontSize20"
            fontWeight="fontWeightSemibold"
          >
            Completed
          </Text>
        </Box>
      </TimelineItem>
    </Timeline>
  );
}
