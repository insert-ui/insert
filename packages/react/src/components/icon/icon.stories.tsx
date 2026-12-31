import { Box, Button, Icon, Text } from "@insert-ui/react";
import IconCalendar from "@tabler/icons-react/icons/IconCalendar";
import IconLock from "@tabler/icons-react/icons/IconLock";
import IconPlus from "@tabler/icons-react/icons/IconPlus";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Icon" });

export const Labels = meta.story({
  render: () => (
    <Box alignItems="start" display="flex" flexDirection="column" gap="space50">
      <Text alignItems="center" display="flex" gap="space20">
        <Icon decorative icon={IconCalendar} /> Today
      </Text>
      <Text alignItems="center" display="flex" gap="space20">
        <Icon icon={IconLock} title="Private" /> Team calendar
      </Text>
      <Button aria-label="Add event" variant="secondary">
        <Icon decorative icon={IconPlus} />
      </Button>
    </Box>
  ),
});

export const Sizes = meta.story({
  render: () => (
    <Box display="flex" flexDirection="column" gap="space40">
      <Text
        alignItems="center"
        display="flex"
        fontSize="fontSize20"
        gap="space20"
        lineHeight="lineHeight10"
      >
        <Icon decorative icon={IconCalendar} size="sizeIcon10" /> Small
      </Text>
      <Text alignItems="center" display="flex" gap="space20">
        <Icon decorative icon={IconCalendar} /> Default
      </Text>
      <Text
        alignItems="center"
        display="flex"
        fontSize="fontSize40"
        gap="space20"
        lineHeight="lineHeight40"
      >
        <Icon decorative icon={IconCalendar} size="sizeIcon40" /> Large
      </Text>
      <Text
        alignItems="center"
        display="flex"
        gap="space20"
        lineHeight={["lineHeight30", null, "lineHeight70"]}
      >
        <Icon
          color="colorTextLink"
          decorative
          icon={IconCalendar}
          size={["sizeIcon30", null, "sizeIcon70"]}
        />{" "}
        Responsive
      </Text>
    </Box>
  ),
});
