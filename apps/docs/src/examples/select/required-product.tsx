import { Label, Option, Select, Text } from "@insert-ui/react";
import { useId } from "react";

export default function SelectExample() {
  const id = useId();

  return (
    <>
      <Label htmlFor={id + "-select_product_demo"} required>
        Select a product
      </Label>
      <Select aria-describedby={id + "-help0"} id={id + "-select_product_demo"} required>
        <Option value="messaging">SMS</Option>
        <Option value="numbers">Phone Numbers</Option>
        <Option value="video">Video</Option>
      </Select>
      <Text as="p" color="colorTextWeak" id={id + "-help0"} marginTop="space20">
        Choose a Twilio product.
      </Text>
    </>
  );
}
