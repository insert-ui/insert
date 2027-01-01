import { Label, Option, Select } from "@insert-ui/react";
import { useId } from "react";

export default function SelectWithDefaultValueExample() {
  const id = useId();

  return (
    <>
      <Label htmlFor={id + "-default_value_demo"} required>
        Phone number
      </Label>
      <Select defaultValue="dogs" id={id + "-default_value_demo"} required>
        <Option value="cats">(415) 555-CATS</Option>
        <Option value="dogs">(415) 555-DOGS</Option>
        <Option value="mice">(415) 555-MICE</Option>
      </Select>
    </>
  );
}
