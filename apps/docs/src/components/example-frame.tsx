import type { ReactNode } from "react";
import { Box, Icon, Text } from "@insert-ui/react";
import { useHydrated } from "@tanstack/react-router";
import IconChevronRight from "@tabler/icons-react/icons/IconChevronRight";
import IconCode from "@tabler/icons-react/icons/IconCode";
import IconLeaf from "@tabler/icons-react/icons/IconLeaf";
import IconMoon from "@tabler/icons-react/icons/IconMoon";
import IconSun from "@tabler/icons-react/icons/IconSun";
import { useExampleTheme } from "../example-theme.ts";
import { CodeBlock } from "./code-block.tsx";

const themes = [
  { icon: IconSun, label: "Light", name: "light" },
  { icon: IconMoon, label: "Dark", name: "dark" },
  { icon: IconLeaf, label: "Forest", name: "forest" },
] as const;

export const liveExampleSection = { id: "live-example", label: "Live example" };

export function ExampleThemePicker({ as = "h2", label }: { as?: "h2" | "p"; label: string }) {
  const hydrated = useHydrated();
  const { selectTheme, theme } = useExampleTheme();

  return (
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
        as={as}
        fontSize="fontSize50"
        fontWeight="fontWeightBold"
        id={liveExampleSection.id}
        lineHeight="lineHeight50"
      >
        {label}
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
  );
}

export function ExampleFrame({
  children,
  header,
  section,
  source,
}: {
  children: ReactNode;
  header?: ReactNode;
  section: string;
  source: string;
}) {
  const { theme } = useExampleTheme();

  return (
    <Box
      aria-labelledby={section}
      as="section"
      borderColor="colorBorderWeaker"
      borderRadius="borderRadius30"
      borderStyle="solid"
      borderWidth="borderWidth10"
    >
      {header}
      <Box
        backgroundColor="colorBackgroundPrimaryWeakest"
        backgroundImage="radial-gradient(color-mix(in srgb, currentColor 15%, transparent) 1px, transparent 1px)"
        backgroundSize="1rem 1rem"
        color="colorText"
        colorScheme="colorScheme"
        data-panda-theme={theme}
        display="grid"
        gridTemplateColumns={header ? "minmax(0, 25rem)" : "minmax(0, 1fr)"}
        justifyContent="center"
        paddingX="space50"
        paddingY={header ? ["space70", "space150"] : "space60"}
      >
        {children}
      </Box>
      <Box as="details" padding="space50">
        <Box
          _focusVisible={{ boxShadow: "shadowFocus" }}
          alignItems="center"
          aria-labelledby={`source-${section} ${section}`}
          as="summary"
          {...{ "&::-webkit-details-marker": { display: "none" } }}
          borderRadius="borderRadius10"
          cursor="pointer"
          display="flex"
          fontWeight="fontWeightMedium"
          gap="space30"
          id={`source-${section}`}
          outline="2px solid transparent"
        >
          <Icon
            decorative
            icon={IconChevronRight}
            {...{ "details[open] > summary > &": { transform: "rotate(90deg)" } }}
          />
          <Icon decorative icon={IconCode} />
          View TSX
        </Box>
        <Box marginTop="space50">
          <CodeBlock code={source} language="tsx" />
        </Box>
      </Box>
    </Box>
  );
}
