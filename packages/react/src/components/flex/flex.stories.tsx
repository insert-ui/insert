import { Box, Flex, Text, type FlexProps } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Flex" });

function Items(props: FlexProps) {
  return (
    <Flex {...props}>
      <Box backgroundColor="colorBackgroundPrimaryWeak" padding="space40">
        First
      </Box>
      <Box backgroundColor="colorBackgroundPrimaryWeaker" padding="space70">
        Second
      </Box>
      <Box backgroundColor="colorBackgroundPrimaryWeak" padding="space40">
        Third
      </Box>
    </Flex>
  );
}

export const FlexOptions = meta.story({
  render: () => (
    <Flex>
      <Flex backgroundColor="colorBackgroundPrimaryWeak" basis={100} grow={0} shrink={1}>
        100 pixels
      </Flex>
      <Box>Next item</Box>
    </Flex>
  ),
});

export const FlexGrow = meta.story({
  render: () => (
    <Flex>
      <Flex backgroundColor="colorBackgroundPrimaryWeak" grow>
        I will grow and shrink
      </Flex>
      <Box>Next item</Box>
    </Flex>
  ),
});

export const FlexShrink = meta.story({
  render: () => (
    <Flex>
      <Flex backgroundColor="colorBackgroundPrimaryWeak" grow shrink={0}>
        <Box width="size40">I won’t shrink</Box>
      </Flex>
      <Box>Next item</Box>
    </Flex>
  ),
});

export const FlexBasis = meta.story({
  render: () => (
    <Flex>
      <Flex backgroundColor="colorBackgroundPrimaryWeak" basis={400}>
        I will always be 400px
      </Flex>
      <Box>Next item</Box>
    </Flex>
  ),
});

export const Row = meta.story({ render: () => <Items /> });

export const Column = meta.story({ render: () => <Items vertical /> });

export const Wrap = meta.story({ render: () => <Items width="size20" wrap /> });

export const Nowrap = meta.story({ render: () => <Items width="size20" /> });

export const VerticalAlignTop = meta.story({ render: () => <Items vAlignContent="top" /> });

export const VerticalAlignCenter = meta.story({ render: () => <Items vAlignContent="center" /> });

export const VerticalAlignBottom = meta.story({ render: () => <Items vAlignContent="bottom" /> });

export const VerticalAlignStretch = meta.story({ render: () => <Items vAlignContent="stretch" /> });

export const HorizontalAlignLeft = meta.story({ render: () => <Items hAlignContent="left" /> });

export const HorizontalAlignCenter = meta.story({ render: () => <Items hAlignContent="center" /> });

export const HorizontalAlignRight = meta.story({ render: () => <Items hAlignContent="right" /> });

export const HorizontalAlignSpaceAround = meta.story({
  render: () => <Items hAlignContent="around" />,
});

export const HorizontalAlignSpaceBetween = meta.story({
  render: () => <Items hAlignContent="between" />,
});

export const Responsive = meta.story({ render: () => <Items vertical={[true, false, true]} /> });

const url = "http://www.extremelylongurlthatmightbreakthelayout.com";

export const ContainedWidth = meta.story({
  render: () => (
    <Flex maxWidth="size70">
      <Flex>
        <Text overflow="hidden" textOverflow="ellipsis" title={url} whiteSpace="nowrap">
          {url}
        </Text>
      </Flex>
      <Flex>
        <Text overflow="hidden" textOverflow="ellipsis" title={url} whiteSpace="nowrap">
          {url}
        </Text>
      </Flex>
    </Flex>
  ),
});

export const CustomizedFlex = meta.story({
  render: () => (
    <>
      <Items />
      <Items backgroundColor="colorBackgroundBusy" />
      <Items backgroundColor="colorBackgroundSuccess" display="inline-flex" padding="space40" />
    </>
  ),
});
