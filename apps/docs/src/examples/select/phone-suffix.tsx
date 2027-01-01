import { Button, Icon, Label, Option, Select, Text } from "@insert-ui/react";
import IconInfoCircle from "@tabler/icons-react/icons/IconInfoCircle";
import { useId, useState } from "react";

export default function PhoneSuffixExample() {
  const id = useId();
  const [open, setOpen] = useState(false);

  return (
    <>
      <Label htmlFor={id + "-select_add_ons_suffix_demo"}>Phone number</Label>
      <Select
        aria-describedby={id + "-help0"}
        id={id + "-select_add_ons_suffix_demo"}
        insertAfter={
          <Button aria-expanded={open} onPress={() => setOpen(!open)} variant="link">
            <Icon
              decorative={false}
              icon={IconInfoCircle}
              size="sizeIcon20"
              title="Get more info"
            />
          </Button>
        }
      >
        <Option value="cats">(415) 555-CATS</Option>
        <Option value="dogs">(415) 555-DOGS</Option>
        <Option value="mice">(415) 555-MICE</Option>
      </Select>
      <Text as="p" color="colorTextWeak" id={id + "-help0"} marginTop="space20">
        {open
          ? "Calls to this number use the US country code."
          : "Use the information button for details."}
      </Text>
    </>
  );
}
