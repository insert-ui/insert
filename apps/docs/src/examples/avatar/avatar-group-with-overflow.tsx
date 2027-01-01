import { Avatar, AvatarGroup, Box, Button, Stack, Text } from "@insert-ui/react";

export default function AvatarGroupWithOverflowExample() {
  return (
    <Stack gap="space40" orientation="vertical">
      <Stack gap="space30" orientation="horizontal">
        <AvatarGroup size="sizeIcon70" variant="user">
          <Avatar name="Maria Ardovini" src="/table/avatar4.png" />
          <Avatar name="Tri O'Hara" src="/table/avatar1.png" />
          <Avatar name="Imani Nakai" src="/avatar/avatar2.png" />
        </AvatarGroup>
        <Button
          _focusVisible={{ outline: "2px solid currentColor", outlineOffset: "4px" }}
          aria-label="+5 more people"
          color="colorTextLink"
          popoverTarget="more-people"
          variant="link"
        >
          +5
        </Button>
        <Box
          backgroundColor="colorBackgroundBody"
          color="colorText"
          id="more-people"
          padding="space50"
          popover="auto"
        >
          Dakota Powers, Merlyn Lund, Toni Morrison, Aayush Iyer and Sarah Li
        </Box>
      </Stack>
      <Stack gap="space30" orientation="horizontal">
        <AvatarGroup size="sizeIcon70" variant="entity">
          <Avatar name="Twilio" src="/avatar/avatar5.png" />
          <Avatar name="Twilio Segment" src="/avatar/avatar6.png" />
          <Avatar name="Twilio Sendgrid" src="/avatar/avatar7.png" />
        </AvatarGroup>
        <Text fontWeight="fontWeightBold">+5</Text>
      </Stack>
    </Stack>
  );
}
