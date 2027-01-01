import { Box, Label, Option, Select, Text } from "@insert-ui/react";
import { useId } from "react";

export default function OfferMultipleChoicesExample() {
  const id = useId();

  return (
    <Box display="grid" gap="space60" gridTemplateColumns="minmax(0, 1fr)">
      <Box>
        <Text as="p" fontWeight="fontWeightBold" marginBottom="space30">
          Do
        </Text>
        <fieldset>
          <legend>Select the clients you would like to test.</legend>
          <Box as="label" display="block">
            <input name="client" type="checkbox" value="apple_mail" /> Apple Mail
          </Box>
          <Box as="label" display="block">
            <input name="client" type="checkbox" value="g_mail" /> GMail
          </Box>
          <Box as="label" display="block">
            <input name="client" type="checkbox" value="outlook" /> Outlook
          </Box>
        </fieldset>
      </Box>
      <Box>
        <Text as="p" fontWeight="fontWeightBold" marginBottom="space30">
          Avoid
        </Text>
        <Label htmlFor={id + "-multiple_dont"}>Select the clients you would like to test</Label>
        <Select id={id + "-multiple_dont"} multiple name="multiple_dont" size={3}>
          <Option value="apple_mail">Apple Mail</Option>
          <Option value="g_mail">GMail</Option>
          <Option value="outlook">Outlook</Option>
        </Select>
      </Box>
    </Box>
  );
}
