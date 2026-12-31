import { Box, Button } from "@insert-ui/react";
import { useState } from "react";

export default function DraftActions() {
  const [message, setMessage] = useState("Draft ready");

  return (
    <Box display="grid" gap="space40">
      <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40">
        <Button onPress={() => setMessage("Draft saved")} variant="primary">
          Save
        </Button>
        <Button onPress={() => setMessage("Changes cancelled")} variant="secondary">
          Cancel
        </Button>
        <Button onPress={() => setMessage("Delete this draft?")} variant="destructive_secondary">
          Delete draft
        </Button>
        <Button
          onPress={() => setMessage("Draft deleted. Use Restore to undo.")}
          variant="destructive"
        >
          Confirm deletion
        </Button>
      </Box>
      <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40">
        <Button onPress={() => setMessage("Editing draft")} variant="link">
          Edit
        </Button>
        <Button onPress={() => setMessage("Delete this draft?")} variant="destructive_link">
          Delete
        </Button>
        <Button onPress={() => setMessage("Draft restored")} size="reset" variant="reset">
          Restore
        </Button>
      </Box>
      <output>{message}</output>
    </Box>
  );
}
