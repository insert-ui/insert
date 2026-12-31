import { Button, Stack, Text } from "@insert-ui/react";
import { useState } from "react";

export default function ProjectActions() {
  const [status, setStatus] = useState("");

  return (
    <>
      <Stack
        backgroundColor="colorBackgroundBody"
        gap="space60"
        orientation="horizontal"
        padding="space40"
      >
        <Button onPress={() => setStatus("Project saved.")} variant="primary">
          Save
        </Button>
        <Button onPress={() => setStatus("Changes canceled.")} variant="secondary">
          Cancel
        </Button>
        <Button onPress={() => setStatus("Project closed.")} variant="link">
          Close project
        </Button>
      </Stack>
      <Text as="p" role="status">
        {status}
      </Text>
    </>
  );
}
