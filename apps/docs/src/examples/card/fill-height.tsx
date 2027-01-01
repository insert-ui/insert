import { Box, Card, Paragraph } from "@insert-ui/react";

export default function FillHeight() {
  return (
    <Box
      display="grid"
      gap="space30"
      gridTemplateColumns="repeat(2,minmax(0,1fr))"
      overflowWrap="anywhere"
    >
      <Box>
        <Card fillHeight padding={{ base: "space30", md: "space100" }}>
          <Paragraph>
            With fillHeight, the card will stretch to fill the height of the container.
          </Paragraph>
        </Card>
      </Box>
      <Box>
        <Card padding={{ base: "space30", md: "space100" }}>
          <Paragraph>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor
            incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
            exercitation ullamco laboris nisi ut aliquip ex.
          </Paragraph>
        </Card>
      </Box>
    </Box>
  );
}
