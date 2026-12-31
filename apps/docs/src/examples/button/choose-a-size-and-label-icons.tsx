import { Box, Button, Icon } from "@insert-ui/react";
import IconArrowDown from "@tabler/icons-react/icons/IconArrowDown";
import { useState } from "react";

export default function CompactActions() {
  const [unread, setUnread] = useState(5);
  const [message, setMessage] = useState("Choose an action to try it.");

  return (
    <Box display="grid" gap="space40">
      <Box alignItems="center" display="flex" flexWrap="wrap" gap="space30">
        <Button onPress={() => setMessage("Draft saved")} size="small" variant="primary">
          Save
        </Button>
        <Button onPress={() => setMessage("Changes cancelled")} size="small" variant="secondary">
          Cancel
        </Button>
        <Button onPress={() => setMessage("Draft deleted")} size="small" variant="destructive">
          Delete draft
        </Button>
        <Button
          onPress={() => setMessage("Attachment removed")}
          size="small"
          variant="destructive_secondary"
        >
          Remove file
        </Button>
      </Box>
      <Box alignItems="center" display="flex" flexWrap="wrap" gap="space30">
        <Button
          onPress={() => setMessage("Latest message: Welcome!")}
          size="rounded_small"
          variant="primary"
        >
          New messages
          <Icon decorative icon={IconArrowDown} size="sizeIcon10" />
        </Button>
        <Button
          onPress={() => {
            setUnread(0);
            setMessage("All messages read");
          }}
          size="rounded_small"
          variant="secondary"
        >
          {unread} unread messages
        </Button>
        <Button onPress={() => setMessage("Chat ended")} size="rounded_small" variant="destructive">
          End chat
        </Button>
        <Button
          onPress={() => setMessage("Participant removed")}
          size="rounded_small"
          variant="destructive_secondary"
        >
          Remove chat participant
        </Button>
      </Box>
      <output>{message}</output>
    </Box>
  );
}
