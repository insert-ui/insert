import { CodeBlock } from "@insert-ui/react";

export default function SingleLineExample() {
  return (
    <CodeBlock
      code={`$ curl -G https://api.twilio.com/2010-04-01/Accounts -u '[YOUR ACCOUNT SID]:[YOUR AUTH TOKEN]'`}
      language="shell"
      variant="single-line"
    />
  );
}
