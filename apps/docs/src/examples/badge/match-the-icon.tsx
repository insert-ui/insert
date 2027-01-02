import { Badge, Box, Icon } from "@insert-ui/react";
import IconAlertTriangle from "@tabler/icons-react/icons/IconAlertTriangle";
import IconInfoCircle from "@tabler/icons-react/icons/IconInfoCircle";

export default function MatchTheIconExample() {
  return (
    <Box display="flex" flexWrap="wrap" gap="space60">
      <Box display="grid" gap="space20" justifyItems="start">
        <strong>Do</strong>
        <Badge as="span" variant="warning">
          <Icon decorative icon={IconAlertTriangle} />
          Warning
        </Badge>
      </Box>
      <Box display="grid" gap="space20" justifyItems="start">
        <strong>Avoid</strong>
        <Badge as="span" variant="warning">
          <Icon decorative icon={IconInfoCircle} />
          Warning
        </Badge>
      </Box>
    </Box>
  );
}
