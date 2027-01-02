import { Box, StatusBadge } from "@insert-ui/react";

export default function Example() {
  return (
    <Box display="flex" flexDirection="column" gap="space40">
      <Box display="flex" flexWrap="wrap" gap="space40">
        <StatusBadge size="small" variant="ProcessSuccess">
          Success
        </StatusBadge>
        <StatusBadge size="small" variant="ProcessError">
          Error
        </StatusBadge>
        <StatusBadge size="small" variant="ProcessWarning">
          Warning
        </StatusBadge>
        <StatusBadge size="small" variant="ProcessNeutral">
          Neutral
        </StatusBadge>
        <StatusBadge size="small" variant="ProcessInProgress">
          In progress
        </StatusBadge>
        <StatusBadge size="small" variant="ProcessDisabled">
          Disabled
        </StatusBadge>
        <StatusBadge size="small" variant="ProcessDraft">
          Draft
        </StatusBadge>
      </Box>
      <Box display="flex" flexWrap="wrap" gap="space40">
        <StatusBadge size="small" variant="ConnectivityAvailable">
          Available
        </StatusBadge>
        <StatusBadge size="small" variant="ConnectivityUnavailable">
          Unavailable
        </StatusBadge>
        <StatusBadge size="small" variant="ConnectivityBusy">
          Busy
        </StatusBadge>
        <StatusBadge size="small" variant="ConnectivityNeutral">
          Neutral
        </StatusBadge>
        <StatusBadge size="small" variant="ConnectivityOffline">
          Offline
        </StatusBadge>
      </Box>
    </Box>
  );
}
