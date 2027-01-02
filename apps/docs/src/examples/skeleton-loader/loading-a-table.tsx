import {
  Button,
  ScreenReaderOnly,
  SkeletonLoader,
  Stack,
  Table,
  TBody,
  Td,
  Th,
  THead,
  Tr,
} from "@insert-ui/react";
import { useState } from "react";

const contacts = [
  { added: "2020-09-17", name: "Adriana Lovelock", opened: "2020-06-28", width: "50%" },
  { added: "2020-03-06", name: "Adam Brown", opened: "2020-08-17", width: "35%" },
  { added: "2020-02-11", name: "Amanda Cutlack", opened: "2020-12-27", width: "55%" },
  { added: "2020-04-29", name: "John Daily", opened: "2020-09-17", width: "30%" },
];

export default function LoadingATable() {
  const [loaded, setLoaded] = useState(false);

  return (
    <Stack gap="space60" orientation="vertical">
      <ScreenReaderOnly role="status">
        {loaded ? "Contacts loaded" : "Loading contacts"}
      </ScreenReaderOnly>
      <Table
        aria-busy={!loaded}
        aria-label="Contacts"
        scrollHorizontally
        tableLayout="fixed"
        width="size60"
      >
        <THead>
          <Tr>
            <Th paddingBlock="space30" paddingInline="space30" scope="col" width="size30">
              Contacts
            </Th>
            <Th paddingBlock="space30" paddingInline="space30" scope="col">
              Date added
            </Th>
            <Th paddingBlock="space30" paddingInline="space30" scope="col">
              Last opened
            </Th>
          </Tr>
        </THead>
        <TBody>
          {contacts.map(({ added, name, opened, width }) => (
            <Tr key={name}>
              <Td paddingBlock="space20" paddingInline="space30">
                {loaded ? name : <SkeletonLoader aria-hidden style={{ width }} />}
              </Td>
              <Td paddingBlock="space20" paddingInline="space30">
                {loaded ? added : <SkeletonLoader aria-hidden style={{ width: "35%" }} />}
              </Td>
              <Td paddingBlock="space20" paddingInline="space30">
                {loaded ? opened : <SkeletonLoader aria-hidden style={{ width: "35%" }} />}
              </Td>
            </Tr>
          ))}
        </TBody>
      </Table>
      <Stack gap="space60" orientation="horizontal">
        <Button onPress={() => setLoaded(true)} size="small" variant="secondary">
          Load content
        </Button>
        <Button onPress={() => setLoaded(false)} size="small" variant="secondary">
          Reset
        </Button>
      </Stack>
    </Stack>
  );
}
