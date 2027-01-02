import { Box, Input, Label } from "@insert-ui/react";
import { useId } from "react";

export default function PositionFields() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Box display="grid" gap="space80" gridTemplateColumns="minmax(0, 1fr)">
        <Box>
          <Label htmlFor={id}>First name</Label>
          <Input autoComplete="given-name" id={id} name="first_name" placeholder="John" />
        </Box>
        <Box>
          <Label htmlFor={id + "-last"}>Last name</Label>
          <Input
            autoComplete="family-name"
            id={id + "-last"}
            name="last_name"
            placeholder="Smith"
          />
        </Box>
      </Box>
    </Box>
  );
}
