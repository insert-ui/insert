import { Box, Icon, ToggleButton } from "@insert-ui/react";
import IconBold from "@tabler/icons-react/icons/IconBold";
import IconCheck from "@tabler/icons-react/icons/IconCheck";
import IconPlayerPause from "@tabler/icons-react/icons/IconPlayerPause";
import IconPlayerPlay from "@tabler/icons-react/icons/IconPlayerPlay";
import IconPlus from "@tabler/icons-react/icons/IconPlus";
import { useState } from "react";

export default function ToggleExamples() {
  const [following, setFollowing] = useState(false);
  const [bold, setBold] = useState(false);
  const [paused, setPaused] = useState(true);
  const [destructive, setDestructive] = useState(true);

  return (
    <Box
      alignItems="center"
      backgroundColor="colorBackgroundBody"
      display="flex"
      flexWrap="wrap"
      gap="space60"
      padding="space40"
    >
      <ToggleButton isSelected={following} onChange={setFollowing} variant="secondary">
        <Icon decorative icon={following ? IconCheck : IconPlus} />
        Follow
      </ToggleButton>
      <ToggleButton
        aria-label="Bold"
        isSelected={bold}
        onChange={setBold}
        size="icon"
        variant="secondary_icon"
      >
        <Icon decorative icon={IconBold} />
      </ToggleButton>
      <ToggleButton
        aria-label="Pause"
        isSelected={paused}
        onChange={setPaused}
        size="circle"
        variant="secondary"
      >
        <Icon decorative icon={paused ? IconPlayerPlay : IconPlayerPause} />
      </ToggleButton>
      <ToggleButton
        aria-label="Destructive"
        isSelected={destructive}
        onChange={setDestructive}
        size="icon"
        variant="destructive_secondary"
      >
        <Icon decorative icon={IconBold} />
      </ToggleButton>
    </Box>
  );
}
