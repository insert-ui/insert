import { useState } from "react";
import { Box } from "@insert-ui/react";

export default function InvoiceButton() {
  const [visible, setVisible] = useState(false);

  const [disabled, setDisabled] = useState(false);

  return (
    <Box display="grid" gap="space40">
      <Box
        _disabled={{
          backgroundColor: "colorBackgroundStrong",
          color: "colorTextWeaker",
          cursor: "not-allowed",
        }}
        _focusVisible={{ boxShadow: "shadowFocus" }}
        _hover={{ backgroundColor: "colorBackgroundPrimaryStrong", color: "colorTextWeakest" }}
        aria-expanded={visible}
        as="button"
        backgroundColor="colorBackgroundPrimary"
        borderRadius="borderRadius20"
        borderWidth="borderWidth0"
        color="colorTextInverse"
        cursor="pointer"
        disabled={disabled}
        font="inherit"
        onClick={() => setVisible(!visible)}
        paddingX="space50"
        paddingY="space30"
        type="button"
      >
        {visible ? "Hide invoice" : "Show invoice"}
      </Box>
      {visible && <Box padding="space40">Amount due: $120.00</Box>}
      <Box alignItems="center" as="label" display="flex" gap="space20">
        <input
          checked={disabled}
          onChange={(event) => setDisabled(event.currentTarget.checked)}
          type="checkbox"
        />{" "}
        Disable invoice button
      </Box>
    </Box>
  );
}
