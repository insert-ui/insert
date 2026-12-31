import { Box, Button, Icon } from "@insert-ui/react";
import IconChevronRight from "@tabler/icons-react/icons/IconChevronRight";
import IconPlus from "@tabler/icons-react/icons/IconPlus";
import { useState } from "react";

export default function PrimaryActions() {
  const [action, setAction] = useState("Choose an example.");

  return (
    <Box display="grid" gap="space40">
      <Box display="flex" flexWrap="wrap" gap="space30">
        <Button onPress={() => setAction("Primary action selected")}>Primary</Button>
        <Button onPress={() => setAction("New draft created")}>
          <Icon decorative icon={IconPlus} />
          Create new
        </Button>
        <Button onPress={() => setAction("Next step selected")}>
          Next
          <Icon decorative icon={IconChevronRight} />
        </Button>
      </Box>
      <output>{action}</output>
    </Box>
  );
}
