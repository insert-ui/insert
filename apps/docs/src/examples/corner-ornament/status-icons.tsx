import {
  Box,
  CornerOrnament,
  CornerOrnamentBase,
  CornerOrnamentContainer,
  Icon,
  ScreenReaderOnly,
  Stack,
} from "@insert-ui/react";
import IconBell from "@tabler/icons-react/icons/IconBell";
import IconCircleFilled from "@tabler/icons-react/icons/IconCircleFilled";
import IconPhoneIncoming from "@tabler/icons-react/icons/IconPhoneIncoming";

export default function StatusIcons() {
  return (
    <Stack gap="space90" orientation="horizontal">
      <CornerOrnamentContainer cornerOrnamentType="icon" size="sizeIcon80">
        <CornerOrnamentBase>
          <Box
            alt="Tri O'Hara"
            as="img"
            borderRadius="borderRadiusCircle"
            size="sizeIcon80"
            src="/table/avatar4.png"
          />
        </CornerOrnamentBase>
        <CornerOrnament>
          <ScreenReaderOnly>Incoming call</ScreenReaderOnly>
          <Icon color="colorTextIcon" decorative icon={IconPhoneIncoming} size="sizeIcon40" />
        </CornerOrnament>
      </CornerOrnamentContainer>
      <CornerOrnamentContainer cornerOrnamentType="icon" size="sizeIcon80">
        <CornerOrnamentBase>
          <Icon color="colorTextIcon" icon={IconBell} size="sizeIcon80" title="Notifications" />
        </CornerOrnamentBase>
        <CornerOrnament>
          <ScreenReaderOnly>You have a notification</ScreenReaderOnly>
          <Icon
            backgroundColor="colorBackgroundBody"
            borderRadius="borderRadiusCircle"
            color="colorTextIconNotification"
            decorative
            icon={IconCircleFilled}
            size="sizeIcon40"
          />
        </CornerOrnament>
      </CornerOrnamentContainer>
      <CornerOrnamentContainer cornerOrnamentType="icon" position="top_end" size="sizeIcon80">
        <CornerOrnamentBase>
          <Box
            alt="Tri O'Hara"
            as="img"
            borderRadius="borderRadiusCircle"
            size="sizeIcon80"
            src="/table/avatar4.png"
          />
        </CornerOrnamentBase>
        <CornerOrnament>
          <ScreenReaderOnly>Incoming call</ScreenReaderOnly>
          <Icon color="colorTextIcon" decorative icon={IconPhoneIncoming} size="sizeIcon40" />
        </CornerOrnament>
      </CornerOrnamentContainer>
      <CornerOrnamentContainer cornerOrnamentType="icon" position="top_end" size="sizeIcon80">
        <CornerOrnamentBase>
          <Icon color="colorTextIcon" icon={IconBell} size="sizeIcon80" title="Notifications" />
        </CornerOrnamentBase>
        <CornerOrnament>
          <ScreenReaderOnly>You have a notification</ScreenReaderOnly>
          <Icon
            backgroundColor="colorBackgroundBody"
            borderRadius="borderRadiusCircle"
            color="colorTextIconNotification"
            decorative
            icon={IconCircleFilled}
            size="sizeIcon40"
          />
        </CornerOrnament>
      </CornerOrnamentContainer>
    </Stack>
  );
}
