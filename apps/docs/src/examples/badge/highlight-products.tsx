import { Badge, Box, Icon, Paragraph } from "@insert-ui/react";
import IconNetwork from "@tabler/icons-react/icons/IconNetwork";
import IconPhone from "@tabler/icons-react/icons/IconPhone";
import { useId } from "react";

export default function HighlightProductsExample() {
  const name = useId();

  return (
    <Box alignItems="flex-start" display="flex" flexWrap="wrap" gap="space40">
      <fieldset>
        <legend>Would you like to enable call recording?</legend>
        <Paragraph>Applies to all incoming and outbound calls.</Paragraph>
        <label>
          <input defaultChecked name={name} type="radio" value="always" /> Always
        </label>{" "}
        <label>
          <input name={name} type="radio" value="never" /> Never
        </label>
      </fieldset>
      <Badge as="span" variant="decorative20">
        <Icon decorative icon={IconNetwork} />
        SIP Trunking
      </Badge>
      <Badge as="span" variant="decorative30">
        <Icon decorative icon={IconPhone} />
        Voice
      </Badge>
    </Box>
  );
}
