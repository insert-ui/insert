import {
  EditableCodeBlock,
  EditableCodeBlockHeader,
  EditableCodeBlockWrapper,
  Paragraph,
} from "@insert-ui/react";
import { useId, useState } from "react";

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

export default function CustomInlineErrorExample() {
  const hintId = useId();
  const [code, setCode] = useState(TypeScriptExample);

  return (
    <>
      <Paragraph id={hintId}>Use a string for the user ID.</Paragraph>
      <EditableCodeBlockWrapper>
        <EditableCodeBlockHeader as="h4">Custom inline error example</EditableCodeBlockHeader>
        <EditableCodeBlock
          aria-describedby={hintId}
          defaultLanguage="typescript"
          defaultValue={TypeScriptExample}
          height="45vh"
          i18nLoadingLabel="Loading code…"
          inlineErrorHoverMessage={{ value: '"id" can only be a string type.' }}
          inlineErrorIsWholeLine={false}
          inlineErrorRange={
            code.split("\n")[2]?.includes("id: number;")
              ? { endColumn: 13, endLineNumber: 3, startColumn: 7, startLineNumber: 3 }
              : undefined
          }
          onChange={(value) => setCode(value ?? "")}
        />
      </EditableCodeBlockWrapper>
    </>
  );
}
