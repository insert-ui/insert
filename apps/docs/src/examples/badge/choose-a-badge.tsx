import { Badge, Box, Icon, DisplayPill, DisplayPillGroup } from "@insert-ui/react";
import IconSparkles from "@tabler/icons-react/icons/IconSparkles";

export default function ChooseABadgeExample() {
  return (
    <Box display="flex" flexWrap="wrap" gap="space60">
      <Box display="grid" gap="space20" justifyItems="start">
        <strong>Do</strong>
        <Badge as="span" variant="new">
          <Icon decorative icon={IconSparkles} />
          Beta
        </Badge>
      </Box>
      <Box display="grid" gap="space20" justifyItems="start">
        <strong>Avoid</strong>
        <DisplayPillGroup aria-label="Release">
          <DisplayPill>Beta</DisplayPill>
        </DisplayPillGroup>
      </Box>
    </Box>
  );
}
