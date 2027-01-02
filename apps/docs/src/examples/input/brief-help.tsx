import { Box, Input, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function BriefHelp() {
  const id = useId();

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Text as="p" fontWeight="fontWeightBold">
        Do
      </Text>
      <Label htmlFor={id}>Phone number</Label>
      <Input aria-describedby={id + "-help"} id={id} type="tel" />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Use the format (###) ###-####.
      </Text>
      <Text as="p" fontWeight="fontWeightBold" marginTop="space80">
        Don&apos;t
      </Text>
      <Label htmlFor={id + "-email"}>Email address</Label>
      <Input aria-describedby={id + "-email" + "-help"} id={id + "-email"} type="email" />
      <Text as="p" color="colorTextWeak" id={id + "-email" + "-help"} marginTop="space20">
        Go to your settings. Then click on email addresses. After that, copy and paste your email
        address in this field.
      </Text>
    </Box>
  );
}
