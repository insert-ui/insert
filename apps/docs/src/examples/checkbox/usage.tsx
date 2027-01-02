import { Checkbox, CheckboxGroup } from "@insert-ui/react";

export default function Usage() {
  return (
    <CheckboxGroup legend="Foo options" name="foo">
      <Checkbox value="foo">Foo</Checkbox>
    </CheckboxGroup>
  );
}
