import { Box, Text } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Text" });

export const TypeScale = meta.story({
  render: () => (
    <Box display="flex" flexDirection="column" gap="space40">
      <Text fontSize="fontSizeDisplay30" lineHeight="lineHeightDisplay30">
        Display 30
      </Text>
      <Text fontSize="fontSizeDisplay20" lineHeight="lineHeightDisplay20">
        Display 20
      </Text>
      <Text fontSize="fontSizeDisplay10" lineHeight="lineHeightDisplay10">
        Display 10
      </Text>
      <Text fontSize="fontSize90" lineHeight="lineHeight90">
        Size 90
      </Text>
      <Text fontSize="fontSize70" lineHeight="lineHeight70">
        Size 70
      </Text>
      <Text fontSize="fontSize60" lineHeight="lineHeight60">
        Size 60
      </Text>
      <Text fontSize="fontSize50" lineHeight="lineHeight50">
        Size 50
      </Text>
      <Text fontSize="fontSize40" lineHeight="lineHeight40">
        Size 40
      </Text>
      <Text>Size 30, the default</Text>
      <Text fontSize="fontSize20" lineHeight="lineHeight20">
        Size 20
      </Text>
    </Box>
  ),
});

export const WeightsAndLineHeights = meta.story({
  render: () => (
    <Box display="grid" gap="space70" gridTemplateColumns={["1fr", null, "1fr 1fr"]}>
      <Box display="flex" flexDirection="column" gap="space30">
        <Text fontWeight="fontWeightNormal">Normal</Text>
        <Text fontWeight="fontWeightMedium">Medium</Text>
        <Text fontWeight="fontWeightSemibold">Semibold</Text>
        <Text fontWeight="fontWeightBold">Bold</Text>
        <Text fontWeight="fontWeightExtrabold">Extrabold</Text>
        <Text fontFamily="fontFamilyCode">Code font</Text>
      </Box>
      <Box display="flex" flexDirection="column" gap="space50" maxWidth="size30">
        <Text lineHeight="lineHeight10">
          Line height 10 puts lines close together. Use it for short text, because long paragraphs
          become hard to read.
        </Text>
        <Text>
          Line height 30 is the default. It suits most text at the default size, such as paragraphs
          and lists.
        </Text>
        <Text lineHeight="lineHeight50">
          Line height 50 gives each line more room. It suits larger text, or text that people read
          slowly.
        </Text>
      </Box>
    </Box>
  ),
});

export const Colors = meta.story({
  render: () => (
    <Box display="flex" flexDirection="column" gap="space30">
      <Text>Default</Text>
      <Text color="colorTextWeak">Weak</Text>
      <Text color="colorTextLink">Link</Text>
      <Text color="colorTextSuccess">Success</Text>
      <Text color="colorTextWarning">Warning</Text>
      <Text color="colorTextError">Error</Text>
      <Text color="colorTextNew">New</Text>
      <Box backgroundColor="colorBackgroundBodyInverse" padding="space50">
        <Text color="colorTextInverse">Inverse</Text>
        <Text color="colorTextInverseWeak">Inverse weak</Text>
      </Box>
    </Box>
  ),
});

export const SemanticElements = meta.story({
  render: () => (
    <Box as="article" display="flex" flexDirection="column" gap="space50" maxWidth="size50">
      <Text as="h2" fontSize="fontSize70" fontWeight="fontWeightBold" lineHeight="lineHeight70">
        Level two heading
      </Text>
      <Text as="p">
        A paragraph with <Text as="strong">strong text</Text>, <Text as="em">emphasis</Text>,{" "}
        <Text as="code" fontFamily="fontFamilyCode">
          code
        </Text>{" "}
        and{" "}
        <Text as="a" color="colorTextLink" href="#semantic-elements" textDecoration="underline">
          a link
        </Text>
        .
      </Text>
      <Text as="h3" fontSize="fontSize50" fontWeight="fontWeightSemibold" lineHeight="lineHeight50">
        Level three heading
      </Text>
      <Text
        as="blockquote"
        borderLeftColor="colorBorderPrimary"
        borderLeftStyle="solid"
        borderLeftWidth="borderWidth30"
        color="colorTextWeak"
        paddingLeft="space50"
      >
        A quotation
      </Text>
    </Box>
  ),
});

export const Responsive = meta.story({
  render: () => (
    <Text
      as="h2"
      fontSize={["fontSize50", "fontSize70", "fontSizeDisplay20"]}
      lineHeight={["lineHeight50", "lineHeight70", "lineHeightDisplay20"]}
    >
      This heading grows at 400px and 1024px
    </Text>
  ),
});
