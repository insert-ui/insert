import { Box, StatusBadge } from "@insert-ui/react";

export default function Example() {
  return (
    <Box display="flex" flexDirection="column" gap="space40">
      <Box display="flex" flexWrap="wrap" gap="space40">
        <StatusBadge size="borderless" variant="ProcessSuccess">
          Success
        </StatusBadge>
        <StatusBadge size="borderless" variant="ProcessError">
          Error
        </StatusBadge>
        <StatusBadge size="borderless" variant="ProcessWarning">
          Warning
        </StatusBadge>
        <StatusBadge size="borderless" variant="ProcessNeutral">
          Neutral
        </StatusBadge>
        <StatusBadge size="borderless" variant="ProcessInProgress">
          In progress
        </StatusBadge>
        <StatusBadge size="borderless" variant="ProcessDisabled">
          Disabled
        </StatusBadge>
        <StatusBadge size="borderless" variant="ProcessDraft">
          Draft
        </StatusBadge>
      </Box>
      <Box display="flex" flexWrap="wrap" gap="space40">
        <StatusBadge size="borderless" variant="ConnectivityAvailable">
          Available
        </StatusBadge>
        <StatusBadge size="borderless" variant="ConnectivityUnavailable">
          Unavailable
        </StatusBadge>
        <StatusBadge size="borderless" variant="ConnectivityBusy">
          Busy
        </StatusBadge>
        <StatusBadge size="borderless" variant="ConnectivityNeutral">
          Neutral
        </StatusBadge>
        <StatusBadge size="borderless" variant="ConnectivityOffline">
          Offline
        </StatusBadge>
      </Box>
    </Box>
  );
}
