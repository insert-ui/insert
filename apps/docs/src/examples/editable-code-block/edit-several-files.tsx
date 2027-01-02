import {
  EditableCodeBlock,
  EditableCodeBlockHeader,
  EditableCodeBlockWrapper,
  Box,
  Stack,
  Paragraph,
} from "@insert-ui/react";
import { useState } from "react";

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

export default function MultiFileEditorExample() {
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
}
