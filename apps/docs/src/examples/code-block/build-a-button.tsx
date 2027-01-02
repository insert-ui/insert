import { CodeBlock, CodeBlockHeader, CodeBlockWrapper } from "@insert-ui/react";

const rubyCode = String.raw`#!/usr/bin/ruby

# Import the library.
require 'tk'

# Root window.
root = TkRoot.new  {
  title 'Push Me'
  background '#111188'
}

# Add a label to the root window.
lab = TkLabel.new(root) {
  text "Hey there,\nPush a button!"
  background '#3333AA'
  foreground '#CCCCFF'
}`;

export default function BuildAButton() {
  return (
    <CodeBlockWrapper>
      <CodeBlockHeader as="h4">Build a button</CodeBlockHeader>
      <CodeBlock
        code={rubyCode}
        i18nCopyLabelAfter="Copied!"
        i18nCopyLabelBefore="Copy code block"
        i18nCopyLabelError="Copy failed. Select and copy the code manually."
        language="ruby"
        showLineNumbers
      />
    </CodeBlockWrapper>
  );
}
