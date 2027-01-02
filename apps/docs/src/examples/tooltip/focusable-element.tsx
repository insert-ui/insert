import { Focusable } from "react-aria-components/Tooltip";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Anchor, Box, Icon, Text, Tooltip, TooltipTrigger } from "@insert-ui/react";
import IconInfoCircle from "@tabler/icons-react/icons/IconInfoCircle";

export default function SocialSecurityNumber() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Box alignItems="center" display="flex" gap="space20">
          <Text as="span">Social Security Number</Text>
          <TooltipTrigger>
            <Focusable>
              <Anchor href="https://www.ssa.gov/number-card">
                <Icon
                  decorative={false}
                  icon={IconInfoCircle}
                  title="About Social Security numbers"
                />
              </Anchor>
            </Focusable>
            <Tooltip>
              Your nine-digit Social Security number is your first and continuous connection with
              Social Security.
            </Tooltip>
          </TooltipTrigger>
        </Box>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
