import {
  EditableCodeBlock,
  EditableCodeBlockHeader,
  EditableCodeBlockWrapper,
  Box,
  Heading,
  Paragraph,
  Stack,
  type EditableCodeBlockProps,
} from "@insert-ui/react";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Editable Code Block" });

const TypeScriptExample = `interface User {
  name: string;
  id: number;
}

class UserAccount {
  name: string;
  id: number;

  constructor(name: string, id: number) {
    this.name = name;
    this.id = id;
  }
}

const user: User = new UserAccount("Murphy", 1);`;

function Example({
  title,
  ...props
}: Omit<EditableCodeBlockProps, "i18nLoadingLabel"> & { title: string }) {
  return (
    <EditableCodeBlockWrapper>
      <EditableCodeBlockHeader>{title}</EditableCodeBlockHeader>
      <EditableCodeBlock
        defaultLanguage="typescript"
        defaultValue={TypeScriptExample}
        height="330px"
        i18nLoadingLabel="Loading code…"
        {...props}
      />
    </EditableCodeBlockWrapper>
  );
}

export const Default = meta.story({
  render: function Render() {
    return <Example title="TypeScript example" />;
  },
});

export const NoLineNumbers = meta.story({
  render: function Render() {
    return <Example lineNumbers="off" title="No line numbers" />;
  },
});

export const NoCodeFolding = meta.story({
  render: function Render() {
    return <Example folding={false} title="No code folding" />;
  },
});

export const NoSpecialFeatures = meta.story({
  render: function Render() {
    return (
      <Example
        folding={false}
        indentationGuide={false}
        lineNumbers="off"
        title="Simple TypeScript example"
      />
    );
  },
});

export const Minimap = meta.story({
  render: function Render() {
    return <Example showMinimap title="Minimap example" />;
  },
});

export const SyntaxError = meta.story({
  render: function Render() {
    return (
      <Example
        defaultValue={`const One = 1;
const Two = "two";
const Four = true;
const Three === 3;`}
        title="Syntax error example"
      />
    );
  },
});

export const CustomInlineError = meta.story({
  render: function Render() {
    return (
      <Example
        inlineErrorHoverMessage={{ value: '"id" can only be a string type.' }}
        inlineErrorIsWholeLine={false}
        inlineErrorRange={{ endColumn: 13, endLineNumber: 3, startColumn: 7, startLineNumber: 3 }}
        title="Custom inline error example"
      />
    );
  },
});

export const GenericError = meta.story({
  render: function Render() {
    return (
      <Stack gap="space40" orientation="vertical">
        <Box
          backgroundColor="colorBackgroundErrorWeakest"
          color="colorTextErrorStrong"
          padding="space50"
          role="alert"
        >
          <Heading as="h4" variant="heading40">
            401 Unauthorized Request
          </Heading>
          <Paragraph marginBottom="space0">Please provide a valid API key.</Paragraph>
        </Box>
        <Example defaultValue="const API_KEY = null;" title="Generic error example" />
      </Stack>
    );
  },
});

export const ReadOnly = meta.story({
  render: function Render() {
    return <Example readOnly title="Read-only example" />;
  },
});

export const WholeLine = meta.story({
  render: function Render() {
    return (
      <Example
        inlineErrorHoverMessage={{ value: "Check this line." }}
        inlineErrorRange={{ endColumn: 2, endLineNumber: 3, startColumn: 1, startLineNumber: 3 }}
        scrollBeyondLastLine
        title="Whole line error"
      />
    );
  },
});

const files = {
  CSS: {
    language: "css",
    name: "style.css",
    value: `.content-area {
  background-color: #fff;
  border: 1px solid #e5e5e5;
  border-radius: 3px;
  padding: 16px;
  margin-bottom: 16px;
}`,
  },
  HTML: {
    language: "html",
    name: "index.html",
    value: `<!DOCTYPE html>
<html>
  <head></head>
  <body>
    <div class="content-area">
      <h1>My Website</h1>
      <p>Welcome to my website</p>
    </div>
  </body>
</html>`,
  },
  JS: {
    language: "javascript",
    name: "script.js",
    value: `// program that checks if the number is positive, negative or zero
// input from the user
const number = parseInt(prompt("Enter a number: "));

// check if number is greater than 0
if (number > 0) {
    console.log("The number is positive");
}

// check if number is 0
else if (number == 0) {
  console.log("The number is zero");
}

// if number is less than 0
else {
      console.log("The number is negative");
}`,
  },
};

export const MultiFileEditor = meta.story({
  render: function Render() {
    const [file, setFile] = useState(files.JS);

    return (
      <Stack gap="space40" orientation="vertical">
        <Box as="fieldset">
          <Box as="legend">Select file</Box>
          {Object.values(files).map((item) => (
            <Box as="label" key={item.name}>
              <input
                checked={file === item}
                name="file"
                onChange={() => setFile(item)}
                type="radio"
              />
              {item.name}
            </Box>
          ))}
          <Paragraph>Show code for the selected file.</Paragraph>
        </Box>
        <EditableCodeBlockWrapper>
          <EditableCodeBlockHeader as="h4">{file.name}</EditableCodeBlockHeader>
          <EditableCodeBlock
            defaultLanguage={file.language}
            defaultValue={file.value}
            height="250px"
            i18nLoadingLabel="Loading code…"
            path={file.name}
          />
        </EditableCodeBlockWrapper>
      </Stack>
    );
  },
});
