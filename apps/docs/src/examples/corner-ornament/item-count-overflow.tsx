import {
  Box,
  Button,
  CornerOrnament,
  CornerOrnamentBase,
  CornerOrnamentContainer,
  Icon,
  ScreenReaderOnly,
  Stack,
} from "@insert-ui/react";
import IconBell from "@tabler/icons-react/icons/IconBell";
import IconCircleFilled from "@tabler/icons-react/icons/IconCircleFilled";
import IconShoppingCart from "@tabler/icons-react/icons/IconShoppingCart";
import { useState } from "react";

export default function ItemCountOverflow() {
  const [read, setRead] = useState(false);

  return (
    <Stack gap="space90" orientation="horizontal">
      <CornerOrnamentContainer cornerOrnamentType="badge" position="top_end" size="sizeIcon80">
        <CornerOrnamentBase>
          <Icon
            color="colorTextIcon"
            icon={IconShoppingCart}
            size="sizeIcon80"
            title="Shopping cart"
          />
        </CornerOrnamentBase>
        <CornerOrnament>
          <ScreenReaderOnly>Item count</ScreenReaderOnly>
          <Box
            as="span"
            backgroundColor="colorBackgroundNotification"
            borderRadius="borderRadiusPill"
            color="colorTextInverse"
            fontSize="fontSize20"
            fontWeight="fontWeightBold"
            lineHeight="lineHeight20"
            paddingInline="space20"
          >
            9+
          </Box>
        </CornerOrnament>
      </CornerOrnamentContainer>
      <Button onPress={() => setRead(true)} variant="secondary">
        <Icon decorative icon={IconBell} size="sizeIcon20" />
        Notifications
        {!read && (
          <Box
            as="span"
            backgroundColor="colorBackgroundNotification"
            borderRadius="borderRadiusPill"
            color="colorTextInverse"
            fontSize="fontSize20"
            fontWeight="fontWeightBold"
            lineHeight="lineHeight20"
            paddingInline="space20"
          >
            10
          </Box>
        )}
      </Button>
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
