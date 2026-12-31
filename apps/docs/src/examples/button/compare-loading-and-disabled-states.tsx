import { Box, Button, Text } from "@insert-ui/react";

export default function ButtonStates() {
  return (
    <Box display="grid" gap="space60">
      {(["loading", "disabled"] as const).map((state) => (
        <Box display="grid" gap="space40" key={state}>
          <Text as="h3" fontWeight="fontWeightBold">
            {state === "loading" ? "Loading" : "Disabled"}
          </Text>
          {(["default", "small"] as const).map((size) => (
            <Box display="flex" flexWrap="wrap" gap="space30" key={size}>
              {(["primary", "secondary", "destructive", "destructive_secondary"] as const).map(
                (variant) => (
                  <Button
                    aria-label={`${state === "loading" ? "Submit" : "Action"}, ${variant}, ${size}`}
                    disabled={state === "disabled"}
                    key={variant}
                    loading={state === "loading"}
                    size={size}
                    variant={variant}
                  >
                    {state === "loading" ? "Submit" : "Action"}
                  </Button>
                ),
              )}
            </Box>
          ))}
          <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40">
            {(["link", "destructive_link", "reset"] as const).map((variant) => (
              <Button
                aria-label={`${state === "loading" ? "Submit" : "Action"}, ${variant}`}
                disabled={state === "disabled"}
                key={variant}
                loading={state === "loading"}
                variant={variant}
              >
                {state === "loading" ? "Submit" : "Action"}
              </Button>
            ))}
          </Box>
        </Box>
      ))}
    </Box>
  );
}
