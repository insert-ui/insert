import { Box, Text } from "@insert-ui/react";
import type { ComponentPropsWithRef } from "react";

type ElementProps<Tag extends "code" | "h1" | "h2" | "h3" | "h4" | "li" | "ol" | "p" | "ul"> = Omit<
  ComponentPropsWithRef<Tag>,
  "color"
>;

export function PageTitle(props: ElementProps<"h1">) {
  return (
    <Text
      as="h1"
      fontFamily="fontFamilyDisplay"
      fontSize={["fontSize100", null, "fontSizeDisplay20"]}
      fontWeight="fontWeightExtrabold"
      letterSpacing="-0.02em"
      lineHeight={["lineHeight100", null, "lineHeightDisplay20"]}
      {...props}
    />
  );
}

export function Lead(props: ElementProps<"p">) {
  return (
    <Text
      as="p"
      color="colorTextWeak"
      fontSize={["fontSize50", null, "fontSize60"]}
      lineHeight={["lineHeight50", null, "lineHeight60"]}
      marginBottom="space40"
      {...props}
    />
  );
}

export function SectionHeading(props: ElementProps<"h2">) {
  return (
    <Text
      as="h2"
      fontFamily="fontFamilyDisplay"
      fontSize={["fontSize70", null, "fontSize90"]}
      fontWeight="fontWeightExtrabold"
      letterSpacing="-0.02em"
      lineHeight={["lineHeight70", null, "lineHeight90"]}
      marginTop="space70"
      {...props}
    />
  );
}

export function TopicHeading(props: ElementProps<"h3">) {
  return (
    <Text
      as="h3"
      fontSize="fontSize60"
      fontWeight="fontWeightBold"
      lineHeight="lineHeight60"
      marginTop="space50"
      {...props}
    />
  );
}

export function SubtopicHeading(props: ElementProps<"h4">) {
  return (
    <Text
      as="h4"
      fontSize="fontSize50"
      fontWeight="fontWeightBold"
      lineHeight="lineHeight50"
      marginTop="space40"
      {...props}
    />
  );
}

export function Paragraph(props: ElementProps<"p">) {
  return <Text as="p" fontSize="fontSize40" lineHeight="lineHeight50" {...props} />;
}

export function UnorderedList(props: ElementProps<"ul">) {
  return (
    <Box as="ul" display="grid" gap="space30" margin="space0" paddingLeft="space70" {...props} />
  );
}

export function OrderedList(props: ElementProps<"ol">) {
  return (
    <Box as="ol" display="grid" gap="space30" margin="space0" paddingLeft="space70" {...props} />
  );
}

export function ListItem(props: ElementProps<"li">) {
  return <Text as="li" fontSize="fontSize40" lineHeight="lineHeight50" {...props} />;
}

export function InlineCode(props: ElementProps<"code">) {
  return (
    <Box
      as="code"
      backgroundColor="colorBackground"
      borderRadius="borderRadius20"
      fontFamily="fontFamilyCode"
      fontSize="fontSize30"
      overflowWrap="anywhere"
      paddingX="space20"
      paddingY="space10"
      {...props}
    />
  );
}
