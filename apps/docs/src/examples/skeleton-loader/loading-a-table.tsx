import { Box, Button, ScreenReaderOnly, SkeletonLoader, Stack } from "@insert-ui/react";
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
      <Box overflowX="auto">
        <Box
          aria-busy={!loaded}
          as="table"
          borderSpacing="0.5rem"
          minWidth="size60"
          tableLayout="fixed"
        >
          <thead>
            <tr>
              <Box as="th" scope="col" textAlign="start" width="size30">
                Contacts
              </Box>
              <Box as="th" scope="col" textAlign="start">
                Date added
              </Box>
              <Box as="th" scope="col" textAlign="start">
                Last opened
              </Box>
            </tr>
          </thead>
          <tbody>
            {contacts.map(({ added, name, opened, width }) => (
              <tr key={name}>
                <td>{loaded ? name : <SkeletonLoader aria-hidden style={{ width }} />}</td>
                <td>{loaded ? added : <SkeletonLoader aria-hidden style={{ width: "35%" }} />}</td>
                <td>{loaded ? opened : <SkeletonLoader aria-hidden style={{ width: "35%" }} />}</td>
              </tr>
            ))}
          </tbody>
        </Box>
      </Box>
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
