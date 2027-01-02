import { Box, StatusBadge } from "@insert-ui/react";

export default function Example() {
  return (
    <Box display="flex" flexDirection="column" gap="space40">
      <Box display="flex" flexWrap="wrap" gap="space40">
        <StatusBadge variant="ProcessSuccess">Success</StatusBadge>
        <StatusBadge variant="ProcessError">Error</StatusBadge>
        <StatusBadge variant="ProcessWarning">Warning</StatusBadge>
        <StatusBadge variant="ProcessNeutral">Neutral</StatusBadge>
        <StatusBadge variant="ProcessInProgress">In progress</StatusBadge>
        <StatusBadge variant="ProcessDisabled">Disabled</StatusBadge>
        <StatusBadge variant="ProcessDraft">Draft</StatusBadge>
      </Box>
      <Box display="flex" flexWrap="wrap" gap="space40">
        <StatusBadge variant="ConnectivityAvailable">Available</StatusBadge>
        <StatusBadge variant="ConnectivityUnavailable">Unavailable</StatusBadge>
        <StatusBadge variant="ConnectivityBusy">Busy</StatusBadge>
        <StatusBadge variant="ConnectivityNeutral">Neutral</StatusBadge>
        <StatusBadge variant="ConnectivityOffline">Offline</StatusBadge>
      </Box>
    </Box>
  );
}
