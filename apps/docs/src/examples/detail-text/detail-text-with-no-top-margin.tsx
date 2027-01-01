import { Box, Card, DetailText, Heading, Icon, Text } from "@insert-ui/react";
import IconArrowUp from "@tabler/icons-react/icons/IconArrowUp";

export default function HandleTime() {
  return (
    <Box display="flex" flexDirection="column" maxWidth="size30">
      <Card display="flex" flexDirection="column" padding={["space40", "space100"]}>
        <Heading as="h4" marginBottom="space0" variant="heading50">
          Average handle time
        </Heading>
        <Box
          display="flex"
          flexWrap="wrap"
          justifyContent="space-between"
          marginBottom="space90"
          marginTop="space70"
        >
          <Text fontSize="fontSize90" fontWeight="fontWeightSemibold" lineHeight="lineHeight70">
            3m
          </Text>
          <Box alignItems="center" color="colorTextPrimary" display="flex">
            <Icon icon={IconArrowUp} size="sizeIcon80" title="Up" />
            <Text
              color="colorTextPrimary"
              fontSize="fontSize90"
              fontWeight="fontWeightSemibold"
              lineHeight="lineHeight70"
            >
              8%
            </Text>
          </Box>
        </Box>
        <Text lineHeight="lineHeight60">Handle time by hour</Text>
        <Box
          alt="Sample graph showing how the handle time increased after 10:00 AM today compared to yesterday."
          as="img"
          display="block"
          marginBottom="space90"
          minWidth="size0"
          objectFit="contain"
          src="/detail-text/graph.png"
        />
        <Box display="flex" flexWrap="wrap" gap="space50" justifyContent="flex-end">
          <Box alignItems="center" display="flex" gap="space40">
            <Box
              borderTopColor="colorBorderPrimary"
              borderTopStyle="solid"
              borderTopWidth="borderWidth20"
              width="sizeSquare50"
            />
            <DetailText marginTop="space0">Today</DetailText>
          </Box>
          <Box alignItems="center" display="flex" gap="space40">
            <Box
              borderTopColor="colorBorderWeak"
              borderTopStyle="dashed"
              borderTopWidth="borderWidth20"
              width="sizeSquare50"
            />
            <DetailText marginTop="space0">Yesterday</DetailText>
          </Box>
        </Box>
      </Card>
    </Box>
  );
}
