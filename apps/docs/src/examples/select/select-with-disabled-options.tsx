import { Label, Option, Select, Text } from "@insert-ui/react";
import { useId } from "react";

export default function SelectWithDisabledOptionsExample() {
  const id = useId();

  return (
    <>
      <Label htmlFor={id + "-disabled_options_demo"}>Phone number capability</Label>
      <Select aria-describedby={id + "-help0"} id={id + "-disabled_options_demo"}>
        <Option disabled value="fax">
          Fax
        </Option>
        <Option disabled value="voice">
          Voice
        </Option>
        <Option value="sms">SMS</Option>
      </Select>
      <Text as="p" color="colorTextWeak" id={id + "-help0"} marginTop="space20">
        Some options in this select are disabled.
      </Text>
    </>
  );
}
