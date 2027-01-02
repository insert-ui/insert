import { Box, Button, Icon, ToggleButton } from "@insert-ui/react";
import IconBold from "@tabler/icons-react/icons/IconBold";
import IconCheck from "@tabler/icons-react/icons/IconCheck";
import IconPlus from "@tabler/icons-react/icons/IconPlus";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "ToggleButton" });

function Follow() {
  const [following, setFollowing] = useState(false);

  return (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space60">
      <ToggleButton isSelected={following} onChange={setFollowing}>
        <Icon decorative icon={following ? IconCheck : IconPlus} />
        Follow
      </ToggleButton>
      <Button onPress={() => setFollowing(false)} variant="secondary">
        Reset
      </Button>
    </Box>
  );
}

export const Controlled = meta.story({ render: () => <Follow /> });

export const Variants = meta.story({
  render: () => (
    <Box display="grid" gap="space60">
      {[false, true].map((selected) => (
        <Box
          alignItems="center"
          display="flex"
          flexWrap="wrap"
          gap="space60"
          key={String(selected)}
        >
          <ToggleButton defaultSelected={selected} variant="secondary">
            Follow
          </ToggleButton>
          <ToggleButton aria-label="Bold" defaultSelected={selected} variant="secondary_icon">
            <Icon decorative icon={IconBold} />
          </ToggleButton>
          <ToggleButton defaultSelected={selected} variant="destructive_secondary">
            Auto-delete
          </ToggleButton>
        </Box>
      ))}
    </Box>
  ),
});

export const Sizes = meta.story({
  render: () => (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space60">
      {(["default", "small", "rounded_small", "reset"] as const).map((size) => (
        <ToggleButton key={size} size={size}>
          Follow
        </ToggleButton>
      ))}
      {(["icon", "icon_small", "circle", "circle_small"] as const).map((size) => (
        <ToggleButton aria-label="Bold" key={size} size={size}>
          <Icon decorative icon={IconBold} />
        </ToggleButton>
      ))}
      <ToggleButton defaultSelected fullWidth>
        Show details
      </ToggleButton>
    </Box>
  ),
});

export const States = meta.story({
  render: () => (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space60">
      <ToggleButton disabled>Follow</ToggleButton>
      <ToggleButton defaultSelected disabled>
        Follow
      </ToggleButton>
      <ToggleButton loading>Follow</ToggleButton>
      <ToggleButton defaultSelected loading>
        Follow
      </ToggleButton>
      <ToggleButton
        _pressed={{ color: "colorText" }}
        borderRadius="borderRadiusPill"
        defaultSelected
      >
        Pin
      </ToggleButton>
    </Box>
  ),
});
