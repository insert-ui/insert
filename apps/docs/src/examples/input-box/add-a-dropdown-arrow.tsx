import {
  Box,
  Icon,
  InputBox,
  InputChevronWrapper,
  getInputChevronIconColor,
} from "@insert-ui/react";
import IconChevronDown from "@tabler/icons-react/icons/IconChevronDown";
import { useId } from "react";

export default function DeliveryTime() {
  const id = useId();

  return (
    <Box
      backgroundColor="colorBackgroundBodyInverse"
      color="colorTextInverse"
      display="grid"
      gap="space20"
      padding="space50"
    >
      <label htmlFor={id}>Delivery time</label>
      <InputBox variant="inverse">
        <Box display="flex" flex="1" position="relative">
          <Box
            appearance="none"
            as="select"
            backgroundColor="colorBackgroundInverse"
            border="none"
            borderRadius="borderRadius30"
            color="colorTextInverse"
            flex="1"
            fontFamily="fontFamilyText"
            fontSize="fontSize30"
            id={id}
            name="time"
            outline="none"
            padding="space30"
            paddingRight="space100"
          >
            <option>Morning</option>
            <option>Afternoon</option>
          </Box>
          <InputChevronWrapper>
            <Icon color={getInputChevronIconColor("inverse")} decorative icon={IconChevronDown} />
          </InputChevronWrapper>
        </Box>
      </InputBox>
    </Box>
  );
}
