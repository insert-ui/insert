import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Anchor, Box, Icon, Text, Tooltip } from "@insert-ui/react";
import IconInfoCircle from "@tabler/icons-react/icons/IconInfoCircle";

export default function SocialSecurityNumber() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Box alignItems="center" display="flex" gap="space20">
          <Text as="span">Social Security Number</Text>
          <Tooltip text="Your nine-digit Social Security number is your first and continuous connection with Social Security.">
            <Anchor href="https://www.ssa.gov/number-card">
              <Icon
                decorative={false}
                icon={IconInfoCircle}
                title="About Social Security numbers"
              />
            </Anchor>
          </Tooltip>
        </Box>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
