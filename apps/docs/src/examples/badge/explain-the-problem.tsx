import { Badge, Box, Icon } from "@insert-ui/react";
import IconAlertOctagonFilled from "@tabler/icons-react/icons/IconAlertOctagonFilled";

export default function ExplainTheProblemExample() {
  return (
    <Box display="flex" flexWrap="wrap" gap="space60">
      <Box display="grid" gap="space20" justifyItems="start">
        <strong>Do</strong>
        <Badge as="span" variant="error">
          <Icon decorative icon={IconAlertOctagonFilled} />
          Token missing
        </Badge>
      </Box>
      <Box display="grid" gap="space20" justifyItems="start">
        <strong>Avoid</strong>
        <Badge as="span" variant="error">
          <Icon decorative icon={IconAlertOctagonFilled} />
          Token
        </Badge>
      </Box>
    </Box>
  );
}
