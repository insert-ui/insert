import { InlineCode, Text } from "@insert-ui/react";

export default function ProxyResources() {
  return (
    <Text as="span">
      A <InlineCode>Service</InlineCode> is the top-level scope of all other resources in the REST
      API. It owns <InlineCode>Sessions</InlineCode> and <InlineCode>Participants</InlineCode> for a
      Proxy application.
    </Text>
  );
}
