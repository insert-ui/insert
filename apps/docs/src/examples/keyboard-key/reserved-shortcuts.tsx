import { Box, KeyboardKey, KeyboardKeyGroup } from "@insert-ui/react";

const commands = [
  ["Copy to clipboard", "C"],
  ["Paste from clipboard", "V"],
  ["Cut to clipboard", "X"],
  ["Undo last action", "Z"],
  ["Redo action", "Y"],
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
          {commands.map(([action, key]) => (
            <tr key={key}>
              <th scope="row">{action}</th>
              {["Control", "Command"].map((modifier) => (
                <Box as="td" key={modifier} padding="space20" textAlign="center">
                  <KeyboardKeyGroup>
                    <KeyboardKey>{modifier}</KeyboardKey>
                    {modifier === "Command" && key === "Y" && <KeyboardKey>Shift</KeyboardKey>}
                    <KeyboardKey>{key}</KeyboardKey>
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
