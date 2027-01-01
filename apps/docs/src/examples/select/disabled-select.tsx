import { Label, Option, Select, Text } from "@insert-ui/react";
import { useId } from "react";

export default function DisabledSelectExample() {
  const id = useId();

  return (
    <>
      <Label disabled htmlFor={id + "-disabled_select_demo"}>
        Phone number capabilities
      </Label>
      <Select aria-describedby={id + "-help0"} disabled id={id + "-disabled_select_demo"}>
        <Option value="fax">Fax</Option>
        <Option value="voice">Voice</Option>
        <Option value="sms">SMS</Option>
      </Select>
      <Text as="p" color="colorTextWeak" id={id + "-help0"} marginTop="space20">
        This select is currently disabled.
      </Text>
    </>
  );
}
