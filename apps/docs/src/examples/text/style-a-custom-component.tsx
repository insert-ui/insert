import { Text } from "@insert-ui/react";
import type { ComponentPropsWithRef } from "react";

function ExternalLink(props: ComponentPropsWithRef<"a">) {
  return <a rel="noreferrer" {...props} />;
}

export default function DocumentationLink() {
  return (
    <Text
      as={ExternalLink}
      color="colorTextLink"
      href="https://github.com/insert-ui/insert"
      textDecoration="underline"
    >
      Read the Insert source
    </Text>
  );
}
