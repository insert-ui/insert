import { Box, Button, ButtonGroup } from "@insert-ui/react";

export default function Actions() {
  return (
    <Box overflowX="auto" padding="space30">
      <ButtonGroup aria-label="Available actions" attached>
        <Button variant="primary">First button</Button>
        <Button variant="secondary">Second button</Button>
        <Button variant="destructive">Destructive button</Button>
      </ButtonGroup>
    </Box>
  );
}
