import {
  Box,
  Button,
  Icon,
  Stack,
  Tooltip,
  TooltipTrigger,
  TooltipShortcuts,
} from "@insert-ui/react";
import IconSearch from "@tabler/icons-react/icons/IconSearch";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

function Search({ showWindows = false }: { showWindows?: boolean }) {
  return (
    <TooltipTrigger>
      <Button aria-keyshortcuts={showWindows ? "Meta+K Control+K" : "Meta+K"} variant="primary">
        <Icon icon={IconSearch} title="Search" />
      </Button>
      <Tooltip>
        <TooltipShortcuts
          actionHeader="Search shortcut"
          keyCombinationsActions={
            showWindows
              ? [
                  { eventKeyCombination: ["Command", "K"], name: "Mac" },
                  { eventKeyCombination: ["Control", "K"], name: "Windows" },
                ]
              : [{ eventKeyCombination: ["Command", "K"], name: "" }]
          }
        />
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
