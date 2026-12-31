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

  const select = {
    appearance: "none",
    backgroundColor: "colorBackgroundInverse",
    border: "none",
    borderRadius: "borderRadius30",
    color: "colorTextInverse",
    flex: "1",
    fontFamily: "fontFamilyText",
    fontSize: "fontSize30",
    minWidth: "size0",
    outline: "none",
    padding: "space30",
    paddingRight: "space100",
  } as const;

  return (
    <Box
      backgroundColor="colorBackgroundBodyInverse"
      color="colorTextInverse"
      display="grid"
      gap="space20"
      gridTemplateColumns="minmax(0, 1fr)"
      padding="space50"
    >
      <label htmlFor={id}>Delivery time</label>
      <InputBox variant="inverse">
        <Box display="flex" flex="1" minWidth="size0" position="relative">
          <Box as="select" {...select} id={id} name="time">
            <option>Morning</option>
            <option>Afternoon</option>
          </Box>
          <InputChevronWrapper>
            <Icon color={getInputChevronIconColor("inverse")} decorative icon={IconChevronDown} />
          </InputChevronWrapper>
        </Box>
      </InputBox>
      <label htmlFor={id + "-limit"}>Daily limit in US dollars</label>
      <InputBox insertAfter="/day" insertBefore="$" variant="inverse">
        <Box display="flex" flex="1" minWidth="size0" position="relative">
          <Box as="select" {...select} id={id + "-limit"} name="limit">
            <option>100</option>
            <option>200</option>
          </Box>
          <InputChevronWrapper>
            <Icon color={getInputChevronIconColor("inverse")} decorative icon={IconChevronDown} />
          </InputChevronWrapper>
        </Box>
      </InputBox>
    </Box>
  );
}
