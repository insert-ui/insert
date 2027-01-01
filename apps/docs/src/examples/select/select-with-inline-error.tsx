import { Icon, Label, Option, Select, Text } from "@insert-ui/react";
import IconAlertCircle from "@tabler/icons-react/icons/IconAlertCircle";
import { useId } from "react";

export default function SelectWithInlineErrorExample() {
  const id = useId();

  return (
    <>
      <Label htmlFor={id + "-inline_error_demo"}>Emergency caller ID</Label>
      <Select aria-describedby={id + "-help0"} hasError id={id + "-inline_error_demo"}>
        <Option value="cats">(415) 555-CATS</Option>
        <Option value="dogs">(415) 555-DOGS</Option>
        <Option value="mice">(415) 555-MICE</Option>
      </Select>
      <Text as="p" color="colorTextError" id={id + "-help0"} marginTop="space20">
        <Icon decorative icon={IconAlertCircle} size="sizeIcon20" /> This number is not set up for
        emergency calls. Choose a number that supports emergency calls.
      </Text>
    </>
  );
}
