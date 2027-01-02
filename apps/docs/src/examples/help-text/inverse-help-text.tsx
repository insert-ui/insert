import { Box, HelpText, Input, Label } from "@insert-ui/react";
import { useId, useState } from "react";

export default function InverseHelpText() {
  const id = useId();
  const [title, setTitle] = useState("");
  const hasError = title.length > 60;

  return (
    <Box backgroundColor="colorBackgroundBodyInverse" padding="space50">
      <Label htmlFor={id} variant="inverse">
        Job title
      </Label>
      <Input
        aria-describedby={id + "-help"}
        hasError={hasError}
        id={id}
        onChange={(event) => setTitle(event.currentTarget.value)}
        type="text"
        value={title}
        variant="inverse"
      />
      <HelpText id={id + "-help"} variant={hasError ? "error_inverse" : "inverse"}>
        {hasError && "Shorten the title. "}Use up to 60 characters so it fits on the badge.
      </HelpText>
    </Box>
  );
}
