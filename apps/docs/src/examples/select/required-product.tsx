import { HelpText, Label, Option, Select } from "@insert-ui/react";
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
      <HelpText id={id + "-help0"}>Choose a Twilio product.</HelpText>
    </>
  );
}
