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

export default function MinimapExample() {
  return (
    <EditableCodeBlockWrapper>
      <EditableCodeBlockHeader as="h4">Minimap example</EditableCodeBlockHeader>
      <EditableCodeBlock
        defaultLanguage="typescript"
        defaultValue={TypeScriptExample}
        height="45vh"
        i18nLoadingLabel="Loading code…"
        showMinimap
      />
    </EditableCodeBlockWrapper>
  );
}
