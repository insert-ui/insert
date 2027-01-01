import { Box, KeyboardKey, KeyboardKeyGroup } from "@insert-ui/react";

const commands = [
  ["Copy to clipboard", ["Control", "C"], ["Command", "C"]],
  ["Paste from clipboard", ["Control", "V"], ["Command", "V"]],
  ["Cut to clipboard", ["Control", "X"], ["Command", "X"]],
  ["Undo last action", ["Control", "Z"], ["Command", "Z"]],
  ["Redo action", ["Control", "Y"], ["Command", "Shift", "Z"]],
] as const;

export default function ReservedShortcuts() {
  return (
    <Box aria-label="Reserved keyboard shortcuts" overflowX="auto" role="region" tabIndex={0}>
      <Box as="table" textAlign="start">
        <thead>
          <tr>
            <th scope="col">Action</th>
            <th scope="col">Windows/Linux</th>
            <th scope="col">Mac</th>
          </tr>
        </thead>
        <tbody>
          {commands.map(([action, windows, mac]) => (
            <tr key={action}>
              <th scope="row">{action}</th>
              {[windows, mac].map((keys) => (
                <Box as="td" key={keys[0]} padding="space20" textAlign="center">
                  <KeyboardKeyGroup>
                    {keys.map((key) => (
                      <KeyboardKey key={key}>{key}</KeyboardKey>
                    ))}
                  </KeyboardKeyGroup>
                </Box>
              ))}
            </tr>
          ))}
        </tbody>
      </Box>
    </Box>
  );
}
