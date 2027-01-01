import { Box, KeyboardKey, KeyboardKeyGroup } from "@insert-ui/react";

export default function Save() {
  return (
    <Box>
      Press{" "}
      <KeyboardKeyGroup>
        <KeyboardKey>Control</KeyboardKey>
        <KeyboardKey>S</KeyboardKey>
      </KeyboardKeyGroup>{" "}
      to save.
    </Box>
  );
}
