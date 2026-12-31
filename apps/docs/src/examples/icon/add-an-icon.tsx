import { Box, Button, Icon } from "@insert-ui/react";
import IconPlus from "@tabler/icons-react/icons/IconPlus";
import { useState } from "react";

export default function Events() {
  const [count, setCount] = useState(0);

  return (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40">
      <Button onPress={() => setCount(count + 1)}>
        <Icon decorative icon={IconPlus} />
        Add event
      </Button>
      <output>Events: {count}</output>
    </Box>
  );
}
