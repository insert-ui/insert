import { Box, Button } from "@insert-ui/react";
import { useRef, useState } from "react";

export default function PlanActions() {
  const editButton = useRef<HTMLButtonElement>(null);
  const [editing, setEditing] = useState(false);

  const [plan, setPlan] = useState("Starter");

  return (
    <Box display="grid" gap="space40">
      <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40">
        <Button onPress={() => setEditing(true)} ref={editButton} variant="link">
          Edit plan
        </Button>
        <Button as="a" href="#plans" variant="primary">
          Plans
        </Button>
      </Box>
      <Box id="plans" tabIndex={-1}>
        {editing ? (
          <Box as="label" display="grid" gap="space20">
            Plan
            <select onChange={(event) => setPlan(event.currentTarget.value)} value={plan}>
              <option>Starter</option>
              <option>Team</option>
            </select>
          </Box>
        ) : (
          `Current plan: ${plan}`
        )}
      </Box>
      {editing && (
        <Button
          onPress={() => {
            setEditing(false);
            editButton.current?.focus();
          }}
          variant="primary"
        >
          Done
        </Button>
      )}
    </Box>
  );
}
