import { Badge, Box, Icon } from "@insert-ui/react";
import IconAlertOctagonFilled from "@tabler/icons-react/icons/IconAlertOctagonFilled";

export default function ExplainTheProblemExample() {
  return (
    <Box display="flex" flexWrap="wrap" gap="space60">
      <Box>
        <strong>Do</strong>
        <Badge as="span" variant="error">
          <Icon decorative icon={IconAlertOctagonFilled} />
          Token missing
        </Badge>
      </Box>
      <Box>
        <strong>Avoid</strong>
        <Badge as="span" variant="error">
          <Icon decorative icon={IconAlertOctagonFilled} />
          Token
        </Badge>
      </Box>
    </Box>
  );
}
