import { Box, Button, Icon } from "@insert-ui/react";
import IconEye from "@tabler/icons-react/icons/IconEye";
import IconX from "@tabler/icons-react/icons/IconX";
import { useState } from "react";

export default function Preview() {
  const [open, setOpen] = useState(true);

  return (
    <Box alignItems="center" display="flex" justifyContent="space-between">
      {open ? "Draft preview" : "Preview closed"}
      <Button
        aria-label={open ? "Close preview" : "Open preview"}
        onPress={() => setOpen(!open)}
        size="icon_small"
        variant="secondary_icon"
      >
        <Icon decorative icon={open ? IconX : IconEye} size="sizeIcon10" />
      </Button>
    </Box>
  );
}
