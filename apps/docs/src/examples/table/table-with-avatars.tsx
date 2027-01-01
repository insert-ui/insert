import { Box, Stack, TBody, THead, Table, Td, Text, Th, Tr } from "@insert-ui/react";

export default function TableWithAvatarsExample() {
  return (
    <Table aria-label="Agent workload with portraits" scrollHorizontally>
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
            <Stack flexWrap="nowrap" gap="space40" orientation="horizontal">
              <Box
                alt=""
                as="img"
                borderRadius="borderRadiusCircle"
                size="sizeIcon60"
                src="/table/avatar1.png"
              />
              <Box>
                <Text as="p">Adam Brown</Text>
                <Text as="p" color="colorTextWeak" fontWeight="fontWeightNormal">
                  adam@brown.com
                </Text>
              </Box>
            </Stack>
          </Th>
          <Td>English, French, Sales, Spanish</Td>
          <Td textAlign="right">35</Td>
        </Tr>
        <Tr>
          <Th scope="row">
            <Stack flexWrap="nowrap" gap="space40" orientation="horizontal">
              <Box
                alt=""
                as="img"
                borderRadius="borderRadiusCircle"
                size="sizeIcon60"
                src="/table/avatar4.png"
              />
              <Box>
                <Text as="p">Adriana Lovelock</Text>
                <Text as="p" color="colorTextWeak" fontWeight="fontWeightNormal">
                  adriana@lovelock.com
                </Text>
              </Box>
            </Stack>
          </Th>
          <Td>English, French, Sales, Spanish</Td>
          <Td textAlign="right">28</Td>
        </Tr>
        <Tr>
          <Th scope="row">
            <Stack flexWrap="nowrap" gap="space40" orientation="horizontal">
              <Box
                alt=""
                as="img"
                borderRadius="borderRadiusCircle"
                size="sizeIcon60"
                src="/table/avatar3.png"
              />
              <Box>
                <Text as="p">Amanda Cutlack</Text>
                <Text as="p" color="colorTextWeak" fontWeight="fontWeightNormal">
                  amanda@cutlack.com
                </Text>
              </Box>
            </Stack>
          </Th>
          <Td>English, French, Sales, Spanish</Td>
          <Td textAlign="right">7</Td>
        </Tr>
      </TBody>
    </Table>
  );
}
