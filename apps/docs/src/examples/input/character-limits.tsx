import { Box, Input, Label, Text } from "@insert-ui/react";
import { useId, useState } from "react";

export default function CharacterLimits() {
  const id = useId();
  const [title, setTitle] = useState("");

  return (
    <Box backgroundColor="colorBackgroundBody" padding="space50">
      <Text as="p" fontWeight="fontWeightBold">
        Do
      </Text>
      <Label htmlFor={id}>Job title (60 characters)</Label>
      <Input
        aria-describedby={id + "-help"}
        id={id}
        insertAfter={<Text as="span">{title.length}/60</Text>}
        maxLength={60}
        onChange={(event) => setTitle(event.target.value)}
        value={title}
      />
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Limit your title to 60 characters so it fits on your badge.
      </Text>
      <Text as="p" fontWeight="fontWeightBold" marginTop="space80">
        Don&apos;t
      </Text>
      <Label htmlFor={id + "-country"}>Abbreviated country</Label>
      <Input id={id + "-country"} maxLength={2} />
    </Box>
  );
}
