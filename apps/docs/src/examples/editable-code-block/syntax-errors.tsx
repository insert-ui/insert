import {
  EditableCodeBlock,
  EditableCodeBlockHeader,
  EditableCodeBlockWrapper,
} from "@insert-ui/react";

export default function SyntaxErrorExample() {
  return (
    <EditableCodeBlockWrapper>
      <EditableCodeBlockHeader as="h4">Syntax error example</EditableCodeBlockHeader>
      <EditableCodeBlock
        defaultLanguage="typescript"
        defaultValue={`const One = 1;
const Two = "two";
const Four = true;
const Three === 3;`}
        height="45vh"
        i18nLoadingLabel="Loading code…"
      />
    </EditableCodeBlockWrapper>
  );
}
