import { Box, Text } from "@insert-ui/react";
import type { ComponentPropsWithRef } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Box" });

export const Spacing = meta.story({
  render: () => (
    <Box display="flex" flexDirection="column" gap="space70">
      <Box as="section">
        <Text as="h2" fontWeight="fontWeightSemibold" marginBottom="space40">
          Padding
        </Text>
        <Box alignItems="start" display="flex" flexWrap="wrap" gap="space40">
          <Box backgroundColor="colorBackgroundPrimaryWeakest" padding="space20">
            <Box backgroundColor="colorBackgroundBody">space20</Box>
          </Box>
          <Box backgroundColor="colorBackgroundPrimaryWeakest" padding="space50">
            <Box backgroundColor="colorBackgroundBody">space50</Box>
          </Box>
          <Box backgroundColor="colorBackgroundPrimaryWeakest" padding="space90">
            <Box backgroundColor="colorBackgroundBody">space90</Box>
          </Box>
          <Box
            backgroundColor="colorBackgroundPrimaryWeakest"
            paddingX="space90"
            paddingY="space20"
          >
            <Box backgroundColor="colorBackgroundBody">X space90, Y space20</Box>
          </Box>
        </Box>
      </Box>
      <Box as="section">
        <Text as="h2" fontWeight="fontWeightSemibold" marginBottom="space40">
          Negative margin
        </Text>
        <Box
          backgroundColor="colorBackgroundPrimaryWeakest"
          maxWidth="size30"
          padding="space50"
          paddingBottom="space0"
        >
          <Box
            backgroundColor="colorBackgroundBody"
            borderColor="colorBorderPrimary"
            borderStyle="solid"
            borderWidth="borderWidth10"
            marginX="spaceNegative50"
            padding="space50"
          >
            spaceNegative50 cancels the space50 padding
          </Box>
        </Box>
      </Box>
    </Box>
  ),
});

export const BordersAndRadii = meta.story({
  render: () => (
    <Box display="grid" gap="space50" gridTemplateColumns="repeat(auto-fill, minmax(12rem, 1fr))">
      <Box
        borderColor="colorBorderWeak"
        borderStyle="solid"
        borderWidth="borderWidth10"
        padding="space50"
      >
        Weak, width 10, square
      </Box>
      <Box
        borderColor="colorBorder"
        borderRadius="borderRadius20"
        borderStyle="solid"
        borderWidth="borderWidth10"
        padding="space50"
      >
        Default, width 10, radius 20
      </Box>
      <Box
        borderColor="colorBorderPrimary"
        borderRadius="borderRadius50"
        borderStyle="solid"
        borderWidth="borderWidth20"
        padding="space50"
      >
        Primary, width 20, radius 50
      </Box>
      <Box
        borderColor="colorBorderError"
        borderRadius="borderRadiusPill"
        borderStyle="dashed"
        borderWidth="borderWidth20"
        paddingX="space70"
        paddingY="space50"
      >
        Error, dashed, pill
      </Box>
      <Box
        borderLeftColor="colorBorderSuccess"
        borderLeftStyle="solid"
        borderLeftWidth="borderWidth40"
        padding="space50"
      >
        Success, left side, width 40
      </Box>
    </Box>
  ),
});

export const Shadows = meta.story({
  render: () => (
    <Box display="grid" gap="space90" gridTemplateColumns="repeat(auto-fill, minmax(12rem, 1fr))">
      <Box borderRadius="borderRadius30" boxShadow="shadowBorder" padding="space60">
        shadowBorder
      </Box>
      <Box borderRadius="borderRadius30" boxShadow="shadowElevation05" padding="space60">
        shadowElevation05
      </Box>
      <Box borderRadius="borderRadius30" boxShadow="shadowElevation10" padding="space60">
        shadowElevation10
      </Box>
      <Box borderRadius="borderRadius30" boxShadow="shadowElevation20" padding="space60">
        shadowElevation20
      </Box>
      <Box borderRadius="borderRadius30" boxShadow="shadowFocus" padding="space60">
        shadowFocus
      </Box>
    </Box>
  ),
});

export const Responsive = meta.story({
  render: () => (
    <Box
      as="ul"
      display="grid"
      gap={["space20", "space50", "space70"]}
      gridTemplateColumns={["1fr", "1fr 1fr", "repeat(4, 1fr)"]}
      listStyleType="none"
      margin="space0"
      padding="space0"
    >
      <Box as="li" backgroundColor="colorBackgroundPrimaryWeakest" padding={["space40", "space70"]}>
        One column at first
      </Box>
      <Box as="li" backgroundColor="colorBackgroundPrimaryWeakest" padding={["space40", "space70"]}>
        Two columns from 400px
      </Box>
      <Box as="li" backgroundColor="colorBackgroundPrimaryWeakest" padding={["space40", "space70"]}>
        Four columns from 1024px
      </Box>
      <Box as="li" backgroundColor="colorBackgroundPrimaryWeakest" padding={["space40", "space70"]}>
        The gap and padding grow too
      </Box>
    </Box>
  ),
});

function Action(props: Omit<ComponentPropsWithRef<"button">, "color">) {
  return (
    <Box
      _active={{ transform: "translateY(1px)" }}
      _disabled={{
        backgroundColor: "colorBackgroundStrong",
        color: "colorTextWeaker",
        cursor: "not-allowed",
      }}
      _focusVisible={{ boxShadow: "shadowFocus" }}
      _hover={{ backgroundColor: "colorBackgroundPrimaryStrong", color: "colorTextWeakest" }}
      _pressed={{ backgroundColor: "colorBackgroundPrimaryStrong", color: "colorTextWeakest" }}
      as="button"
      backgroundColor="colorBackgroundPrimary"
      borderRadius="borderRadius20"
      borderWidth="borderWidth0"
      color="colorTextInverse"
      cursor="pointer"
      font="inherit"
      outline="none"
      paddingX="space50"
      paddingY="space30"
      type="button"
      {...props}
    />
  );
}

export const States = meta.story({
  render: () => (
    <Box display="flex" flexDirection="column" gap="space60">
      <Text>Point at a control, press it, or move to it with the Tab key.</Text>
      <Box alignItems="center" display="flex" flexWrap="wrap" gap="space50">
        <Action>Button</Action>
        <Action aria-pressed>Pressed button</Action>
        <Action disabled>Disabled button</Action>
        <Box
          _focusVisible={{ boxShadow: "shadowFocus" }}
          _hover={{ color: "colorTextLinkStrong", textDecoration: "none" }}
          as="a"
          borderRadius="borderRadius10"
          color="colorTextLink"
          href="#states"
          outline="none"
          textDecoration="underline"
        >
          Link
        </Box>
      </Box>
      <Box alignItems="start" display="flex" flexDirection="column" gap="space20">
        <Box as="label" htmlFor="email">
          Email
        </Box>
        <Box
          _focusVisible={{ boxShadow: "shadowFocus" }}
          _invalid={{ borderColor: "colorBorderError" }}
          _placeholder={{ color: "colorTextWeak" }}
          aria-describedby="email-error"
          aria-invalid
          as="input"
          backgroundColor="colorBackgroundBody"
          borderColor="colorBorder"
          borderRadius="borderRadius20"
          borderStyle="solid"
          borderWidth="borderWidth10"
          color="colorText"
          font="inherit"
          id="email"
          outline="none"
          padding="space30"
          placeholder="name@example.com"
          type="email"
        />
        <Text color="colorTextError" id="email-error">
          Enter an email address
        </Text>
      </Box>
    </Box>
  ),
});

export const Composition = meta.story({
  render: () => (
    <Box
      as="article"
      borderRadius="borderRadius30"
      boxShadow="shadowElevation20"
      maxWidth="size40"
      overflow="hidden"
    >
      <Box as="header" backgroundColor="colorBackgroundPrimaryWeakest" padding="space60">
        <Text as="h2" fontSize="fontSize60" lineHeight="lineHeight60">
          Team plan
        </Text>
      </Box>
      <Box display="flex" flexDirection="column" gap="space50" padding="space60">
        <Text>Box renders the article, header and list. Action is a component built from Box.</Text>
        <Box as="ul" margin="space0" paddingLeft="space60">
          <Text as="li">Ten people</Text>
          <Text as="li">Shared projects</Text>
        </Box>
        <Box alignSelf="start" as={Action}>
          Choose plan
        </Box>
      </Box>
    </Box>
  ),
});
