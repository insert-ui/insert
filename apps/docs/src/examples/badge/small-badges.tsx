import { Badge, Box } from "@insert-ui/react";

export default function SmallBadgesExample() {
  return (
    <Box columnGap="space40" display="flex" flexWrap="wrap" rowGap="space60">
      <Badge as="span" size="small" variant="neutral">
        Neutral
      </Badge>
      <Badge as="span" size="small" variant="warning">
        Warning
      </Badge>
      <Badge as="span" size="small" variant="error">
        Error
      </Badge>
      <Badge as="span" size="small" variant="success">
        Success
      </Badge>
      <Badge as="span" size="small" variant="new">
        New
      </Badge>
    </Box>
  );
}
