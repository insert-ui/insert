import { Badge, Box, Icon } from "@insert-ui/react";
import IconInfoCircle from "@tabler/icons-react/icons/IconInfoCircle";

export default function BadgeWithAnchorFunctionalityExample() {
  return (
    <Box columnGap="space40" display="flex" flexWrap="wrap" rowGap="space60">
      <Badge as="a" href="https://www.twilio.com/docs" variant="neutral">
        <Icon decorative icon={IconInfoCircle} />
        Info
      </Badge>
    </Box>
  );
}
