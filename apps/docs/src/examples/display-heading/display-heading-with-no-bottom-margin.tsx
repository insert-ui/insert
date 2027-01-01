import { Card, DisplayHeading } from "@insert-ui/react";

export default function NoBottomMargin() {
  return (
    <Card>
      <DisplayHeading
        as="h2"
        marginBottom="space0"
        overflowWrap="anywhere"
        variant="displayHeading10"
      >
        Display Heading with no margin
      </DisplayHeading>
    </Card>
  );
}
