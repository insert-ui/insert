import { Badge, Box } from "@insert-ui/react";

export default function CounterExample() {
  return (
    <Box columnGap="space40" display="flex" flexWrap="wrap">
      <Badge as="span" variant="neutral_counter">
        100
      </Badge>
      <Badge as="span" variant="error_counter">
        100
      </Badge>
      <Badge as="span" variant="notification_counter">
        100
      </Badge>
    </Box>
  );
}
