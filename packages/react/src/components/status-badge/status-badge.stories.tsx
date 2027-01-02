import { Box, StatusBadge } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Status Badge" });

function Gallery({ size }: { size: "default" | "small" | "borderless" }) {
  return (
    <Box display="flex" flexDirection="column" gap="space40">
      <Box display="flex" flexWrap="wrap" gap="space40">
        <StatusBadge size={size} variant="ProcessSuccess">
          Success
        </StatusBadge>
        <StatusBadge size={size} variant="ProcessError">
          Error
        </StatusBadge>
        <StatusBadge size={size} variant="ProcessWarning">
          Warning
        </StatusBadge>
        <StatusBadge size={size} variant="ProcessNeutral">
          Neutral
        </StatusBadge>
        <StatusBadge size={size} variant="ProcessInProgress">
          In progress
        </StatusBadge>
        <StatusBadge size={size} variant="ProcessDisabled">
          Disabled
        </StatusBadge>
        <StatusBadge size={size} variant="ProcessDraft">
          Draft
        </StatusBadge>
      </Box>
      <Box display="flex" flexWrap="wrap" gap="space40">
        <StatusBadge size={size} variant="ConnectivityAvailable">
          Available
        </StatusBadge>
        <StatusBadge size={size} variant="ConnectivityUnavailable">
          Unavailable
        </StatusBadge>
        <StatusBadge size={size} variant="ConnectivityBusy">
          Busy
        </StatusBadge>
        <StatusBadge size={size} variant="ConnectivityNeutral">
          Neutral
        </StatusBadge>
        <StatusBadge size={size} variant="ConnectivityOffline">
          Offline
        </StatusBadge>
      </Box>
    </Box>
  );
}

export const Default = meta.story({ render: () => <Gallery size="default" /> });

export const Small = meta.story({ render: () => <Gallery size="small" /> });

export const Borderless = meta.story({ render: () => <Gallery size="borderless" /> });

export const Overrides = meta.story({
  render: () => (
    <StatusBadge
      color={{ md: "colorText" }}
      display={{ md: "inline-flex" }}
      paddingX={{ md: "space60" }}
      variant="ProcessDraft"
    >
      Borrador
    </StatusBadge>
  ),
});
