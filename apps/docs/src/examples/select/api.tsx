import { Label, Option, Select, Text } from "@insert-ui/react";
import { useId, useState } from "react";

export default function ApiExample() {
  const id = useId();
  const [value, setValue] = useState("foo-bar");

  return (
    <>
      <Label htmlFor={id + "-foo"} required>
        Foo
      </Label>
      <Select
        aria-describedby={id + "-help0"}
        id={id + "-foo"}
        name="foo"
        onChange={(event) => setValue(event.currentTarget.value)}
        required
        value={value}
      >
        <Option value="foo-bar">Foo Bar</Option>
        <Option value="bar-foo">Bar Foo</Option>
      </Select>
      <Text as="p" color="colorTextWeak" id={id + "-help0"} marginTop="space20">
        Select one. The form will send {value}.
      </Text>
    </>
  );
}
