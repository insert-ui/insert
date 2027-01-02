import type { JSX } from "react";
import { Box, type BoxProps } from "../box/index.ts";
import { KeyboardKey, KeyboardKeyGroup } from "../keyboard-key/index.ts";
import { Stack } from "../stack/index.ts";

export type TooltipShortcutsProps = Omit<
  BoxProps,
  "as" | "children" | "dangerouslySetInnerHTML"
> & {
  actionHeader?: string;
  keyCombinationsActions: ReadonlyArray<{
    disabled?: boolean;
    eventKeyCombination: ReadonlyArray<string>;
    name: string;
  }>;
};

export function TooltipShortcuts({
  actionHeader,
  keyCombinationsActions,
  ...props
}: TooltipShortcutsProps): JSX.Element {
  return (
    <Stack gap="space40" orientation="vertical" {...props}>
      {actionHeader && (
        <Box as="p" fontWeight="fontWeightSemibold" margin="space0">
          {actionHeader}
        </Box>
      )}
      {keyCombinationsActions.map(({ disabled, eventKeyCombination, name }) => (
        <Box
          alignItems="center"
          display="flex"
          flexWrap="wrap"
          justifyContent="space-between"
          key={name + eventKeyCombination.join("+")}
        >
          {name && (
            <Box as="span" marginRight="space70">
              {name}
            </Box>
          )}
          <KeyboardKeyGroup disabled={disabled} variant="inverse">
            {eventKeyCombination.map((key) => (
              <KeyboardKey key={key}>{key}</KeyboardKey>
            ))}
          </KeyboardKeyGroup>
        </Box>
      ))}
    </Stack>
  );
}
