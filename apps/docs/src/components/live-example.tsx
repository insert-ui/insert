import { Box, Text } from "@insert-ui/react";
import { useHydrated } from "@tanstack/react-router";
import { CodeXml, Leaf, Moon, Sun } from "lucide-react";
import { useExampleTheme } from "../example-theme.ts";
import { AccountPanel } from "./account-panel.tsx";
import source from "./account-panel.tsx?raw";
import { CodeBlock } from "./code-block.tsx";

const themes = [
  { Icon: Sun, label: "Light", name: "light" },
  { Icon: Moon, label: "Dark", name: "dark" },
  { Icon: Leaf, label: "Forest", name: "forest" },
] as const;

export const liveExampleSection = { id: "live-example", label: "Live example" };

export function LiveExample() {
  const hydrated = useHydrated();
  const { selectTheme, theme } = useExampleTheme();

  return (
    <Box
      aria-labelledby={liveExampleSection.id}
      as="section"
      borderColor="colorBorderWeaker"
      borderRadius="borderRadius30"
      borderStyle="solid"
      borderWidth="borderWidth10"
    >
      <Box
        alignItems="center"
        columnGap="space60"
        display="flex"
        flexWrap="wrap"
        justifyContent="space-between"
        padding="space50"
        rowGap="space40"
      >
        <Text
          as="h2"
          fontSize="fontSize50"
          fontWeight="fontWeightBold"
          id={liveExampleSection.id}
          lineHeight="lineHeight50"
        >
          {liveExampleSection.label}
        </Text>
        <Box
          aria-label="Example theme"
          as="fieldset"
          borderWidth="borderWidth0"
          columnGap={["space30", "space50", "space60"]}
          disabled={!hydrated}
          display="flex"
          flexWrap="wrap"
          margin="space0"
          padding="space0"
          rowGap="space30"
        >
          {themes.map(({ Icon, label, name }) => (
            <Box
              alignItems="center"
              as="label"
              cursor="pointer"
              display="flex"
              gap={["space20", "space30"]}
              key={name}
            >
              <Box
                _focusVisible={{ boxShadow: "shadowFocus" }}
                accentColor="currentColor"
                as="input"
                borderRadius="borderRadiusCircle"
                checked={theme === name}
                color="colorTextLink"
                cursor="pointer"
                margin="space0"
                name="example-theme"
                onChange={() => {
                  selectTheme(name);
                }}
                outline="2px solid transparent"
                size="sizeSquare60"
                type="radio"
                value={name}
              />
              <Box as="span" display={["none", "flex"]}>
                <Icon aria-hidden size={18} />
              </Box>
              {label}
            </Box>
          ))}
        </Box>
      </Box>
      <Box
        backgroundColor="colorBackgroundPrimaryWeakest"
        backgroundImage="radial-gradient(color-mix(in srgb, currentColor 15%, transparent) 1px, transparent 1px)"
        backgroundSize="1rem 1rem"
        color="colorText"
        colorScheme="colorScheme"
        data-panda-theme={theme}
        display="grid"
        gridTemplateColumns="minmax(0, 25rem)"
        justifyContent="center"
        paddingX="space50"
        paddingY={["space70", "space150"]}
      >
        <AccountPanel />
      </Box>
      <Box as="details" padding="space50">
        <Box
          _focusVisible={{ boxShadow: "shadowFocus" }}
          as="summary"
          borderRadius="borderRadius10"
          cursor="pointer"
          fontWeight="fontWeightMedium"
          outline="2px solid transparent"
        >
          <Box
            alignItems="center"
            as="span"
            display="inline-flex"
            gap="space30"
            marginLeft="space20"
          >
            <CodeXml aria-hidden size={18} />
            View TSX
          </Box>
        </Box>
        <Box marginTop="space50">
          <CodeBlock code={source} />
        </Box>
      </Box>
    </Box>
  );
}
