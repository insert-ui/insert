import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Box, Tooltip, type BoxProps } from "@insert-ui/react";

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
        <Tooltip text="Forwarding refs correctly!">
          <FancyButton>Fancy!</FancyButton>
        </Tooltip>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
