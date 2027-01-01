import { Anchor, Box, Truncate } from "@insert-ui/react";

const url = "https://paste.twilio.design/introduction/about-paste";

export default function Example() {
  return (
    <Box maxWidth="size30">
      <Anchor href={url}>
        <Truncate title="Learn more about Paste">{url}</Truncate>
      </Anchor>
    </Box>
  );
}
