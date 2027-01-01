import {
  Box,
  CornerOrnament,
  CornerOrnamentBase,
  CornerOrnamentContainer,
  Icon,
  ScreenReaderOnly,
  Stack,
} from "@insert-ui/react";
import IconShoppingCart from "@tabler/icons-react/icons/IconShoppingCart";

export default function CounterBadges() {
  return (
    <Stack gap="space90" orientation="horizontal">
      <CornerOrnamentContainer cornerOrnamentType="badge" size="sizeIcon80">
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
            100
          </Box>
        </CornerOrnament>
      </CornerOrnamentContainer>
      <CornerOrnamentContainer cornerOrnamentType="badge" size="sizeIcon80">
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
            100
          </Box>
        </CornerOrnament>
      </CornerOrnamentContainer>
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
            100
          </Box>
        </CornerOrnament>
      </CornerOrnamentContainer>
      <CornerOrnamentContainer cornerOrnamentType="badge" position="top_end" size="sizeIcon80">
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
            100
          </Box>
        </CornerOrnament>
      </CornerOrnamentContainer>
    </Stack>
  );
}
