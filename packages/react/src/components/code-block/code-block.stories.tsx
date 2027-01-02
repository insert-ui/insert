import {
  CodeBlock,
  CodeBlockHeader,
  CodeBlockTab,
  CodeBlockTabList,
  CodeBlockTabPanel,
  CodeBlockWrapper,
  type CodeBlockProps,
} from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Code Block" });

const copyLabels = {
  i18nCopyLabelAfter: "Copied!",
  i18nCopyLabelBefore: "Copy code block",
  i18nCopyLabelError: "Copy failed. Select and copy the code manually.",
};

const command =
  "$ curl -G https://api.twilio.com/2010-04-01/Accounts -u '[YOUR ACCOUNT SID]:[YOUR AUTH TOKEN]'";

const source = "https://www.twilio.com/docs/usage/api";

const code = `const client = require("twilio")(accountSid, authToken);

client.messages.create({
  body: "This is the ship that made the Kessel Run in fourteen parsecs?",
  from: "+15017122661",
  to: "+15558675310"
});`;

export const SingleLine = meta.story({
  render: () => <CodeBlock {...copyLabels} code={command} language="shell" variant="single-line" />,
});

export const SingleLineWithLink = meta.story({
  render: () => (
    <CodeBlock
      i18nLinkLabel="Open code block in new page"
      {...copyLabels}
      code={command}
      externalLink={source}
      language="shell"
      variant="single-line"
    />
  ),
});

export const Headerless = meta.story({
  render: () => <CodeBlock {...copyLabels} code={code} language="javascript" />,
});

function Sample({
  link,
  ...props
}: Pick<CodeBlockProps, "maxLines" | "showLineNumbers" | "wrapLines"> & { link?: boolean }) {
  const destination = link
    ? { externalLink: source, i18nLinkLabel: "Open the API guide in a new tab" }
    : {};

  return (
    <CodeBlockWrapper maxWidth="size40">
      <CodeBlockHeader>send.js</CodeBlockHeader>
      <CodeBlock {...copyLabels} code={code} language="javascript" {...destination} {...props} />
    </CodeBlockWrapper>
  );
}

export const MultiLine = meta.story({ render: () => <Sample /> });

export const LineNumbers = meta.story({ render: () => <Sample showLineNumbers /> });

export const Wrapped = meta.story({ render: () => <Sample showLineNumbers wrapLines /> });

export const Limited = meta.story({ render: () => <Sample maxLines={3} /> });

export const WithLink = meta.story({
  render: () => <Sample link />,
});

export const Formatted = meta.story({
  render: () => (
    <CodeBlock
      code={command}
      copyTextFormatter={(text) => text.slice(2)}
      i18nCopyLabelAfter="Command copied"
      i18nCopyLabelBefore="Copy command"
      i18nCopyLabelError="Select the command to copy it"
      language="shell"
      paddingX="space40"
      variant="single-line"
    />
  ),
});

const snippets = {
  bash: 'echo "Hello"',
  c: 'printf("Hello");',
  csharp: 'Console.WriteLine("Hello");',
  go: 'fmt.Println("Hello")',
  groovy: 'println "Hello"',
  java: 'System.out.println("Hello");',
  javascript: code,
  json: '{"message":"Hello"}',
  jsx: "<p>Hello</p>",
  php: '<?php echo "Hello";',
  python: 'print("Hello")',
  ruby: 'puts "Hello"',
  shell: "$ echo Hello",
} satisfies Record<CodeBlockProps["language"], string>;

function Languages({
  languages,
  maxLines,
  orientation,
}: {
  languages: Array<CodeBlockProps["language"]>;
  maxLines?: number;
  orientation?: "horizontal" | "vertical";
}) {
  const items = languages.map((language) => ({ id: language }));

  return (
    <CodeBlockWrapper maxWidth="size50" orientation={orientation}>
      <CodeBlockHeader as="h2" fontWeight="fontWeightBold">
        Code samples
      </CodeBlockHeader>
      <CodeBlockTabList aria-label="Language" columnGap="space30" items={items}>
        {({ id: language }) => <CodeBlockTab textTransform="capitalize">{language}</CodeBlockTab>}
      </CodeBlockTabList>
      {languages.map((language) => (
        <CodeBlockTabPanel id={language} key={language} paddingTop="space20">
          <CodeBlock
            {...copyLabels}
            code={snippets[language]}
            language={language}
            maxLines={maxLines}
          />
        </CodeBlockTabPanel>
      ))}
    </CodeBlockWrapper>
  );
}

export const Tabs = meta.story({
  render: () => <Languages languages={["javascript", "python"]} />,
});

export const Vertical = meta.story({
  render: () => <Languages languages={["javascript", "python"]} orientation="vertical" />,
});

export const Overflow = meta.story({
  render: () => (
    <Languages
      languages={[
        "javascript",
        "python",
        "ruby",
        "csharp",
        "java",
        "php",
        "go",
        "groovy",
        "bash",
        "c",
        "json",
        "jsx",
        "shell",
      ]}
      maxLines={3}
    />
  ),
});
