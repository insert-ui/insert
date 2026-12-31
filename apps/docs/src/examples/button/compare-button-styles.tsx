import { Box, Button, Icon } from "@insert-ui/react";
import IconPlus from "@tabler/icons-react/icons/IconPlus";
import IconX from "@tabler/icons-react/icons/IconX";
import IconMinus from "@tabler/icons-react/icons/IconMinus";
import { useState } from "react";

export default function Styles() {
  const [choice, setChoice] = useState("Choose a style to see its name.");

  return (
    <Box display="grid" gap="space40">
      {(["default", "small"] as const).map((size) => (
        <Box display="flex" flexWrap="wrap" gap="space30" key={size}>
          {(["primary", "secondary", "destructive", "destructive_secondary"] as const).map(
            (variant) => (
              <Button
                aria-label={`Action, ${variant} ${size}`}
                key={variant}
                onPress={() => setChoice(`${variant} · ${size}`)}
                size={size}
                variant={variant}
              >
                {variant === "primary" && size === "default" && <span aria-hidden>✊</span>}
                Action
              </Button>
            ),
          )}
        </Box>
      ))}
      <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40">
        {(["link", "destructive_link", "reset"] as const).map((variant) => (
          <Button
            aria-label={`Action, ${variant}`}
            key={variant}
            onPress={() => setChoice(variant)}
            variant={variant}
          >
            Action
          </Button>
        ))}
        <Button
          aria-label="Add to cart"
          onPress={() => setChoice("primary_icon")}
          size="reset"
          variant="primary_icon"
        >
          <Icon decorative icon={IconPlus} />
        </Button>
        <Button
          aria-label="Close"
          onPress={() => setChoice("secondary_icon")}
          size="reset"
          variant="secondary_icon"
        >
          <Icon decorative icon={IconX} />
        </Button>
        <Button
          aria-label="Remove"
          onPress={() => setChoice("destructive_icon")}
          size="reset"
          variant="destructive_icon"
        >
          <Icon decorative icon={IconMinus} />
        </Button>
      </Box>
      <output>{choice}</output>
    </Box>
  );
}
