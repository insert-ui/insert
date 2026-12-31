import { Box, Icon, Text } from "@insert-ui/react";
import { useHydrated } from "@tanstack/react-router";
import IconChevronRight from "@tabler/icons-react/icons/IconChevronRight";
import IconCode from "@tabler/icons-react/icons/IconCode";
import IconLeaf from "@tabler/icons-react/icons/IconLeaf";
import IconMoon from "@tabler/icons-react/icons/IconMoon";
import IconSun from "@tabler/icons-react/icons/IconSun";
import { useExampleTheme } from "../example-theme.ts";
import { AccountPanel } from "./account-panel.tsx";
import source from "./account-panel.tsx?raw";
import { CodeBlock } from "./code-block.tsx";

const themes = [
  { icon: IconSun, label: "Light", name: "light" },
  { icon: IconMoon, label: "Dark", name: "dark" },
  { icon: IconLeaf, label: "Forest", name: "forest" },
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
          {themes.map(({ icon, label, name }) => (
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
              <Icon decorative display={["none", "inline-flex"]} icon={icon} />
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
      <style>{`
        .example-source > summary::-webkit-details-marker { display: none; }
        .example-source[open] > summary > .example-chevron { transform: rotate(90deg); }
      `}</style>
      <Box as="details" className="example-source" padding="space50">
        <Box
          _focusVisible={{ boxShadow: "shadowFocus" }}
          alignItems="center"
          as="summary"
          borderRadius="borderRadius10"
          cursor="pointer"
          display="flex"
          fontWeight="fontWeightMedium"
          gap="space30"
          outline="2px solid transparent"
        >
          <Icon className="example-chevron" decorative icon={IconChevronRight} />
          <Icon decorative icon={IconCode} />
          View TSX
        </Box>
        <Box marginTop="space50">
          <CodeBlock code={source} />
        </Box>
      </Box>
    </Box>
  );
}
