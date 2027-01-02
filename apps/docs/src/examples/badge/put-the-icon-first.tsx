import { Badge, Box, Icon } from "@insert-ui/react";
import IconCircleCheck from "@tabler/icons-react/icons/IconCircleCheck";

export default function PutTheIconFirstExample() {
  return (
    <Box display="flex" flexWrap="wrap" gap="space60">
      <Box display="grid" gap="space20" justifyItems="start">
        <strong>Do</strong>
        <Badge as="span" variant="success">
          <Icon decorative icon={IconCircleCheck} />
          Success
        </Badge>
      </Box>
      <Box display="grid" gap="space20" justifyItems="start">
        <strong>Avoid</strong>
        <Badge as="span" variant="success">
          Success
          <Icon decorative icon={IconCircleCheck} />
        </Badge>
      </Box>
    </Box>
  );
}
