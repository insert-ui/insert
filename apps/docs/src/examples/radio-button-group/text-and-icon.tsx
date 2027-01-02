import { Box, Icon, RadioButton, RadioButtonGroup } from "@insert-ui/react";
import IconPhone from "@tabler/icons-react/icons/IconPhone";
import IconMessage from "@tabler/icons-react/icons/IconMessage";
import IconMail from "@tabler/icons-react/icons/IconMail";

export default function Product() {
  return (
    <Box overflowX="auto" padding="space20">
      <RadioButtonGroup
        attached
        helpText="The product you choose will be used for your new role."
        legend="Choose a product"
        name="product"
      >
        <RadioButton value="phone">
          <Icon decorative icon={IconPhone} />
          Phone
        </RadioButton>
        <RadioButton value="text">
          <Icon decorative icon={IconMessage} />
          Text
        </RadioButton>
        <RadioButton value="email">
          <Icon decorative icon={IconMail} />
          Email
        </RadioButton>
      </RadioButtonGroup>
    </Box>
  );
}
