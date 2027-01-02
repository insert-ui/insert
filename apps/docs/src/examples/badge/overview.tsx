import { Badge, Box } from "@insert-ui/react";

export default function OverviewExample() {
  return (
    <Box columnGap="space40" display="flex" flexWrap="wrap" rowGap="space60">
      <Badge as="span" variant="neutral">
        Neutral
      </Badge>
      <Badge as="span" variant="warning">
        Warning
      </Badge>
      <Badge as="span" variant="error">
        Error
      </Badge>
      <Badge as="span" variant="success">
        Success
      </Badge>
      <Badge as="span" variant="new">
        New
      </Badge>

      <Badge as="span" variant="decorative10">
        Decorative 10
      </Badge>
      <Badge as="span" variant="decorative20">
        Decorative 20
      </Badge>
      <Badge as="span" variant="decorative30">
        Decorative 30
      </Badge>
      <Badge as="span" variant="decorative40">
        Decorative 40
      </Badge>
      <Badge as="span" variant="brand10">
        Brand 10
      </Badge>
      <Badge as="span" variant="brand20">
        Brand 20
      </Badge>
      <Badge as="span" variant="brand30">
        Brand 30
      </Badge>
      <Badge as="span" variant="neutral_counter">
        1
      </Badge>
      <Badge as="span" variant="error_counter">
        1
      </Badge>
      <Badge as="span" variant="notification_counter">
        100
      </Badge>
    </Box>
  );
}
