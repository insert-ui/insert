import { CodeBlock } from "@insert-ui/react";

export default function SingleLineExample() {
  return (
    <CodeBlock
      code={`$ curl -G https://api.twilio.com/2010-04-01/Accounts -u '[YOUR ACCOUNT SID]:[YOUR AUTH TOKEN]'`}
      copyTextFormatter={(code) => {
        const formattedCode = code
          .replace("[YOUR ACCOUNT SID]", "XXXXXXX")
          .replace("[YOUR AUTH TOKEN]", "1234567890");

        return formattedCode;
      }}
      i18nCopyLabelAfter="Copied!"
      i18nCopyLabelBefore="Copy code block"
      i18nCopyLabelError="Copy failed. Select and copy the code manually."
      language="shell"
      variant="single-line"
    />
  );
}
