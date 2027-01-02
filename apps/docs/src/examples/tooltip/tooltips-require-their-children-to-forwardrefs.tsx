import { Focusable } from "react-aria-components/Tooltip";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Box, Tooltip, TooltipTrigger, type BoxProps } from "@insert-ui/react";

function FancyButton({ children, ref, ...props }: Omit<BoxProps<"button">, "as">) {
  return (
    <Box
      as="button"
      backgroundColor="colorBackgroundBody"
      borderColor="colorBorder"
      borderRadius="borderRadius20"
      borderStyle="solid"
      borderWidth="borderWidth10"
      color="colorText"
      padding="space30"
      ref={ref}
      type="button"
      {...props}
    >
      Fancy button: {children}
    </Box>
  );
}

export default function CustomTrigger() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <TooltipTrigger>
          <Focusable>
            <FancyButton>Fancy!</FancyButton>
          </Focusable>
          <Tooltip>Forwarding refs correctly!</Tooltip>
        </TooltipTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
