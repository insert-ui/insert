import { HelpText, Input, Label } from "@insert-ui/react";
import { useId } from "react";

export default function Api() {
  const id = useId();

  return (
    <>
      <Label htmlFor={id} required>
        Foo
      </Label>
      <Input aria-describedby={id + "-help"} id={id} required type="text" />
      <HelpText id={id + "-help"}>Enter some text.</HelpText>
    </>
  );
}
