import { Box, Button, Icon, ScreenReaderOnly } from "@insert-ui/react";
import IconEye from "@tabler/icons-react/icons/IconEye";
import IconEyeOff from "@tabler/icons-react/icons/IconEyeOff";
import { useState } from "react";

export default function Balance() {
  const [visible, setVisible] = useState(false);

  return (
    <Box alignItems="center" display="flex" gap="space40">
      Balance {visible ? "$24.50" : "••••"}
      <Button
        _focusVisible={{ outline: "2px solid currentColor", outlineOffset: "4px" }}
        onPress={() => setVisible(!visible)}
        size="icon"
        variant="secondary_icon"
      >
        <Icon decorative icon={visible ? IconEyeOff : IconEye} />
        <ScreenReaderOnly>{visible ? "Hide balance" : "Show balance"}</ScreenReaderOnly>
      </Button>
    </Box>
  );
}
