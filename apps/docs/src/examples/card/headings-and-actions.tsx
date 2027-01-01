import { Box, Text } from "@insert-ui/react";

export default function HeadingsAndActions() {
  return (
    <Box
      display="grid"
      gap="space50"
      gridTemplateColumns={{ base: "minmax(0,1fr)", md: "repeat(2,minmax(0,1fr))" }}
    >
      {[
        ["do1-primary-button", "Do give one action priority."],
        ["dont1-primary-button", "Don’t give two buttons equal priority."],
        ["do2-heading-in-card", "Do match the heading level to the page."],
        ["dont2-multiple-primary", "Don’t use a row of cards to promote competing actions."],
      ].map(([image, caption]) => (
        <Box as="figure" display="flex" flexDirection="column" key={image} margin="space0">
          <Box alt="" as="img" objectFit="contain" src={`/card/${image}.png`} />
          <Text as="figcaption">{caption}</Text>
        </Box>
      ))}
    </Box>
  );
}
