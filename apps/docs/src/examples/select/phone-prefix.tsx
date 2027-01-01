import { Label, Option, Select, Text } from "@insert-ui/react";
import { useId } from "react";

export default function PhonePrefixExample() {
  const id = useId();

  return (
    <>
      <Label htmlFor={id + "-select_add_ons_prefix_demo"}>Phone number</Label>
      <Select
        aria-describedby={id + "-help0"}
        id={id + "-select_add_ons_prefix_demo"}
        insertBefore={
          <Text as="span" color="colorTextWeak" fontWeight="fontWeightSemibold">
            +1
          </Text>
        }
      >
        <Option value="cats">(415) 555-CATS</Option>
        <Option value="dogs">(415) 555-DOGS</Option>
        <Option value="mice">(415) 555-MICE</Option>
      </Select>
      <Text as="p" color="colorTextWeak" id={id + "-help0"} marginTop="space20">
        All numbers use the US country code +1.
      </Text>
    </>
  );
}
