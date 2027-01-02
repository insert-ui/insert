import {
  EditableCodeBlock,
  EditableCodeBlockHeader,
  EditableCodeBlockWrapper,
} from "@insert-ui/react";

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

export default function NoSpecialFeaturesExample() {
  return (
    <EditableCodeBlockWrapper>
      <EditableCodeBlockHeader as="h4">Simple TypeScript example</EditableCodeBlockHeader>
      <EditableCodeBlock
        defaultLanguage="typescript"
        defaultValue={TypeScriptExample}
        folding={false}
        height="45vh"
        i18nLoadingLabel="Loading code…"
        indentationGuide={false}
        lineNumbers="off"
      />
    </EditableCodeBlockWrapper>
  );
}
