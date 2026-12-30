import { Box } from "@insert-ui/react";
import { createTheme, darkTheme, lightTheme, type Theme } from "@insert-ui/react/theme";
import type { ReactNode } from "react";
import { forest } from "../../../storybook/themes.ts";
import { useExampleTheme, type ThemeName } from "../example-theme.ts";
import { InlineCode } from "./prose.tsx";

const themes = {
  dark: { label: "dark", values: darkTheme },
  forest: { label: "Forest", values: createTheme(lightTheme, forest) },
  light: { label: "light", values: lightTheme },
} satisfies Record<ThemeName, { label: string; values: Theme }>;

const tokens = [
  { name: "colorText", use: "Headings and body text." },
  { name: "colorTextWeak", use: "Supporting text, such as a person's role." },
  { name: "colorTextLink", use: "Links." },
] as const;

function percentRgbToHex(value: string) {
  const channels = value.match(/^rgb\(([\d.]+)% ([\d.]+)% ([\d.]+)%\)$/);

  if (!channels) {
    return value;
  }

  const hexChannels = channels.slice(1).map((channel) =>
    Math.round((Number(channel) / 100) * 255)
      .toString(16)
      .padStart(2, "0"),
  );

  return `#${hexChannels.join("")}`;
}

interface CellProps {
  children: ReactNode;
  wideOnly?: boolean;
}

function HeaderCell({ children, wideOnly }: CellProps) {
  return (
    <Box
      as="th"
      color="colorTextWeak"
      display={wideOnly ? ["none", null, "table-cell"] : "table-cell"}
      fontWeight="fontWeightSemibold"
      padding={["space30", "space40"]}
      scope="col"
    >
      {children}
    </Box>
  );
}

function Cell({ children, wideOnly }: CellProps) {
  return (
    <Box
      as="td"
      borderTopColor="colorBorderWeaker"
      borderTopStyle="solid"
      borderTopWidth="borderWidth10"
      display={wideOnly ? ["none", null, "table-cell"] : "table-cell"}
      padding={["space30", "space40"]}
    >
      {children}
    </Box>
  );
}

export function TokenTable() {
  const { label, values } = themes[useExampleTheme().theme];

  return (
    <Box as="table" borderCollapse="collapse" textAlign="left">
      <Box as="caption" color="colorTextWeak" padding="space40" textAlign="left">
        Values in the {label} theme
      </Box>
      <thead>
        <tr>
          <HeaderCell>Token</HeaderCell>
          <HeaderCell>Value</HeaderCell>
          <HeaderCell wideOnly>Use</HeaderCell>
        </tr>
      </thead>
      <tbody>
        {tokens.map(({ name, use }) => {
          const color = percentRgbToHex(values.textColors[name]);

          return (
            <tr key={name}>
              <Cell>
                <InlineCode>{name}</InlineCode>
                <Box
                  color="colorTextWeak"
                  display={["block", null, "none"]}
                  fontSize="fontSize30"
                  marginTop="space30"
                >
                  {use}
                </Box>
              </Cell>
              <Cell>
                <Box
                  alignItems="center"
                  display="flex"
                  fontFamily="fontFamilyCode"
                  gap={["space30", "space40"]}
                >
                  <Box
                    borderColor="colorBorderWeaker"
                    borderRadius="borderRadius20"
                    borderStyle="solid"
                    borderWidth="borderWidth10"
                    flexShrink={0}
                    size="sizeSquare70"
                    style={{ backgroundColor: color }}
                  />
                  {color}
                </Box>
              </Cell>
              <Cell wideOnly>{use}</Cell>
            </tr>
          );
        })}
      </tbody>
    </Box>
  );
}
