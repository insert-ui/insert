import { Box, Button, Icon, TBody, THead, Table, Td, Text, Th, Tr } from "@insert-ui/react";
import { useState, useId } from "react";
import IconInfoCircle from "@tabler/icons-react/icons/IconInfoCircle";

export default function TableWithTooltipsOnHeadersExample() {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <Table aria-label="Message log with SID help" scrollHorizontally>
      <THead>
        <Tr>
          <Th scope="col">Date</Th>
          <Th scope="col">
            <Box alignItems="center" display="flex">
              <Text as="span" marginRight="space10">
                SID
              </Text>
              <Box
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => setOpen(false)}
                position="relative"
              >
                <Button
                  aria-describedby={id}
                  aria-label="About SID"
                  onBlur={() => setOpen(false)}
                  onFocus={() => setOpen(true)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") {
                      setOpen(false);
                    }
                  }}
                  onPress={() => setOpen(true)}
                  size="reset"
                  variant="reset"
                >
                  <Icon decorative icon={IconInfoCircle} />
                </Button>
                <Box
                  backgroundColor="colorBackgroundInverse"
                  color="colorTextInverse"
                  hidden={!open}
                  id={id}
                  left="0"
                  padding="space30"
                  position="absolute"
                  role="tooltip"
                  top="100%"
                  whiteSpace="nowrap"
                  zIndex="zIndex10"
                >
                  SID number
                </Box>
              </Box>
            </Box>
          </Th>
          <Th scope="col">From</Th>
        </Tr>
      </THead>
      <TBody>
        <Tr>
          <Td>
            <Text as="p">16:24:28 PDT</Text>
            <Text as="p">2020-09-17</Text>
          </Td>
          <Td>
            <Text as="span" fontFamily="fontFamilyCode">
              SM0yc4mxi6cn4z13bte7qmflc2drc85mlp
            </Text>
          </Td>
          <Td>(602) 609-6747</Td>
        </Tr>
        <Tr>
          <Td>
            <Text as="p">16:24:28 PDT</Text>
            <Text as="p">2020-09-17</Text>
          </Td>
          <Td>
            <Text as="span" fontFamily="fontFamilyCode">
              SMl29llgoihx286uhxfb0yc5n0sg391x5n
            </Text>
          </Td>
          <Td>(602) 609-6747</Td>
        </Tr>
        <Tr>
          <Td>
            <Text as="p">16:24:28 PDT</Text>
            <Text as="p">2020-09-17</Text>
          </Td>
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
