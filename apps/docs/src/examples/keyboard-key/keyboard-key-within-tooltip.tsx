import { Box, Button, Icon, KeyboardKey, KeyboardKeyGroup, Stack } from "@insert-ui/react";
import IconSearch from "@tabler/icons-react/icons/IconSearch";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { Tooltip, TooltipTrigger } from "react-aria-components/Tooltip";

function Search({ showWindows = false }: { showWindows?: boolean }) {
  return (
    <TooltipTrigger delay={0}>
      <Button aria-keyshortcuts={showWindows ? "Meta+K Control+K" : "Meta+K"} variant="primary">
        <Icon icon={IconSearch} title="Search" />
      </Button>
      <Tooltip>
        <Box
          backgroundColor="colorBackgroundBodyInverse"
          borderRadius="borderRadius20"
          color="colorTextInverse"
          display="grid"
          gap="space20"
          padding="space40"
        >
          <strong>Search shortcut</strong>
          <Box>
            {showWindows && "Mac "}
            <KeyboardKeyGroup variant="inverse">
              <KeyboardKey>Command</KeyboardKey>
              <KeyboardKey>K</KeyboardKey>
            </KeyboardKeyGroup>
          </Box>
          {showWindows && (
            <Box>
              Windows{" "}
              <KeyboardKeyGroup variant="inverse">
                <KeyboardKey>Control</KeyboardKey>
                <KeyboardKey>K</KeyboardKey>
              </KeyboardKeyGroup>
            </Box>
          )}
        </Box>
      </Tooltip>
    </TooltipTrigger>
  );
}

export default function SearchShortcuts() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <Stack gap="space60" orientation="horizontal">
          <Search showWindows />
          <Search />
        </Stack>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
