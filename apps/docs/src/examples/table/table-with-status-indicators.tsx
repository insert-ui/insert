import { Box, Icon, TBody, THead, Table, Td, Text, Th, Tr } from "@insert-ui/react";
import IconAlertTriangle from "@tabler/icons-react/icons/IconAlertTriangle";
import IconCircleCheck from "@tabler/icons-react/icons/IconCircleCheck";
import IconCircleX from "@tabler/icons-react/icons/IconCircleX";

export default function TableWithStatusIndicatorsExample() {
  return (
    <Table aria-label="Email validation" scrollHorizontally>
      <THead>
        <Tr>
          <Th scope="col">Result</Th>
          <Th scope="col">SID</Th>
          <Th scope="col">Email address</Th>
        </Tr>
      </THead>
      <TBody>
        <Tr>
          <Td>
            <Box alignItems="center" display="flex">
              <Icon color="colorTextIconSuccess" decorative icon={IconCircleCheck} />
              <Text as="p" marginLeft="space20">
                Valid
              </Text>
            </Box>
            <Text as="p" color="colorTextWeak" marginLeft="space70">
              2020-09-17
            </Text>
          </Td>
          <Td>
            <Text as="span" fontFamily="fontFamilyCode">
              SM0yc4mxi6cn4z13bte7qmflc2drc85mlp
            </Text>
          </Td>
          <Td>hayden74@hotmail.com</Td>
        </Tr>
        <Tr>
          <Td>
            <Box alignItems="center" display="flex">
              <Icon color="colorTextIconWarning" decorative icon={IconAlertTriangle} />
              <Text as="p" marginLeft="space20">
                Risky
              </Text>
            </Box>
            <Text as="p" color="colorTextWeak" marginLeft="space70">
              2020-09-17
            </Text>
          </Td>
          <Td>
            <Text as="span" fontFamily="fontFamilyCode">
              SMl29llgoihx286uhxfb0yc5n0sg391x5n
            </Text>
          </Td>
          <Td>beyrek70@hotmail.com</Td>
        </Tr>
        <Tr>
          <Td>
            <Box alignItems="center" display="flex">
              <Icon color="colorTextIconError" decorative icon={IconCircleX} />
              <Text as="p" marginLeft="space20">
                Invalid
              </Text>
            </Box>
            <Text as="p" color="colorTextWeak" marginLeft="space70">
              2020-09-17
            </Text>
          </Td>
          <Td>
            <Text as="span" fontFamily="fontFamilyCode">
              SMxarke3v30fv17hauqn86a7nhgm3b5d87
            </Text>
          </Td>
          <Td>kevin@hotmail.com</Td>
        </Tr>
      </TBody>
    </Table>
  );
}
