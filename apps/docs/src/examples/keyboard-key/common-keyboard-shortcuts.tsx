import { Box, KeyboardKey, KeyboardKeyGroup } from "@insert-ui/react";

const commands = [
  ["Open search", "K"],
  ["Bold text", "B"],
  ["Italicize text", "I"],
  ["Underline text", "U"],
] as const;

export default function CommonShortcuts() {
  return (
    <Box aria-label="Search and formatting shortcuts" overflowX="auto" role="region" tabIndex={0}>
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
