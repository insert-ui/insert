import { Box, DisplayPill, DisplayPillGroup, Icon, Truncate } from "@insert-ui/react";
import IconChartBar from "@tabler/icons-react/icons/IconChartBar";
import IconCode from "@tabler/icons-react/icons/IconCode";
import IconRouter from "@tabler/icons-react/icons/IconRouter";
import IconSpeakerphone from "@tabler/icons-react/icons/IconSpeakerphone";

export default function TruncatingTextExample() {
  return (
    <DisplayPillGroup aria-label="Products">
      <DisplayPill>
        <Icon decorative icon={IconRouter} size="sizeIcon10" />
        <Box maxWidth="size10" minWidth="size0">
          <Truncate title="Internet of Things">Internet of Things</Truncate>
        </Box>
      </DisplayPill>
      <DisplayPill>
        <Icon decorative icon={IconSpeakerphone} size="sizeIcon10" />
        <Box maxWidth="size10" minWidth="size0">
          <Truncate title="Marketing Campaigns">Marketing Campaigns</Truncate>
        </Box>
      </DisplayPill>
      <DisplayPill>
        <Icon decorative icon={IconCode} size="sizeIcon10" />
        <Box maxWidth="size10" minWidth="size0">
          <Truncate title="CodeExchange Partner">CodeExchange Partner</Truncate>
        </Box>
      </DisplayPill>
      <DisplayPill>
        <Icon decorative icon={IconChartBar} size="sizeIcon10" />
        <Box maxWidth="size10" minWidth="size0">
          <Truncate title="Engagement Intelligence Platform">
            Engagement Intelligence Platform
          </Truncate>
        </Box>
      </DisplayPill>
    </DisplayPillGroup>
  );
}
