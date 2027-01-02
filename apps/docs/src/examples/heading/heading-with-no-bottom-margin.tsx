import { Card, Heading } from "@insert-ui/react";

export default function HeadingWithNoBottomMargin() {
  return (
    <Card>
      <Heading as="h2" marginBottom="space0" variant="heading10">
        Heading with no margin
      </Heading>
    </Card>
  );
}
