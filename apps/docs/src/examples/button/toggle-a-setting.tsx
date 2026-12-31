import { Box, Icon } from "@insert-ui/react";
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
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space50">
      <Box
        alignItems="center"
        aria-pressed={following}
        as="button"
        backgroundColor={following ? "colorBackgroundPrimaryWeakest" : "colorBackgroundBody"}
        color="colorTextLink"
        display="flex"
        gap="space20"
        onClick={() => setFollowing(!following)}
        padding="space30"
        type="button"
      >
        <Icon decorative icon={following ? IconCheck : IconPlus} />
        Follow
      </Box>
      <Box
        aria-label="Bold"
        aria-pressed={bold}
        as="button"
        backgroundColor="colorBackgroundBody"
        borderColor={bold ? "colorBorderPrimary" : "colorBorderWeaker"}
        borderStyle={bold ? "double" : "solid"}
        borderWidth="borderWidth30"
        color={bold ? "colorTextLink" : "colorText"}
        onClick={() => setBold(!bold)}
        padding="space30"
        type="button"
      >
        <Icon decorative icon={IconBold} />
      </Box>
      <Box
        aria-label="Pause"
        aria-pressed={paused}
        as="button"
        backgroundColor={paused ? "colorBackgroundPrimaryWeakest" : "colorBackgroundBody"}
        borderRadius="borderRadiusCircle"
        color="colorTextLink"
        onClick={() => setPaused(!paused)}
        padding="space30"
        type="button"
      >
        <Icon decorative icon={paused ? IconPlayerPlay : IconPlayerPause} />
      </Box>
      <Box alignItems="center" as="label" display="flex" gap="space20">
        <Box
          aria-pressed={destructive}
          as="button"
          backgroundColor={
            destructive ? "colorBackgroundDestructiveWeakest" : "colorBackgroundBody"
          }
          borderStyle={destructive ? "double" : "solid"}
          borderWidth="borderWidth30"
          color="colorTextError"
          onClick={() => setDestructive(!destructive)}
          padding="space30"
          type="button"
        >
          <Icon decorative icon={IconBold} />
        </Box>
        Destructive
      </Box>
    </Box>
  );
}
