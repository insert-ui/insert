import { Box, Button, Text } from "@insert-ui/react";
import { createTheme, darkTheme, lightTheme, type Theme } from "@insert-ui/react/theme";
import { useHydrated } from "@tanstack/react-router";
import { useMemo, useRef, useState } from "react";
import { forest } from "../../../storybook/themes.ts";
import { useExampleTheme, type ThemeName } from "../example-theme.ts";
import { TokenCard } from "./token-card.tsx";
import { filterTokenGroups, groupLabels, readTokenGroups } from "./token-catalog.ts";

const previewSize = 4;

const themes = {
  dark: darkTheme,
  forest: createTheme(lightTheme, forest),
  light: lightTheme,
} satisfies Record<ThemeName, Theme>;

const guidance: Partial<Record<keyof Theme, string>> = {
  colorSchemes: "Sets the system colors for browser controls.",
  fonts: "Browsers use the first available font in each list.",
  sizings: "Bars stop at the edge of each sample.",
  spacings: "Bars show the distance. Negative margins pull elements closer together.",
  zIndices: "Compare the primary color layer with the layer at zIndex50.",
};

const field = {
  _focusVisible: { boxShadow: "shadowFocus" },
  backgroundColor: "colorBackgroundBody",
  borderColor: "colorBorder",
  borderRadius: "borderRadius20",
  borderStyle: "solid",
  borderWidth: "borderWidth10",
  color: "colorText",
  fontFamily: "fontFamilyText",
  fontSize: "fontSize40",
  height: "sizeSquare110",
  minWidth: "size0",
  paddingX: "space30",
} as const;

export function TokenExplorer() {
  const hydrated = useHydrated();
  const { selectTheme, theme } = useExampleTheme();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const [expanded, setExpanded] = useState(false);
  const filters = useRef<HTMLDivElement>(null);
  const search = useRef<HTMLInputElement>(null);
  const groups = useMemo(() => readTokenGroups(themes[theme], theme), [theme]);
  const results = filterTokenGroups(groups, query, category);
  const count = results.reduce((sum, group) => sum + group.entries.length, 0);

  const filtered = Boolean(query.trim() || category);
  const compact = !filtered && !expanded;

  const visible = compact
    ? results.reduce((sum, group) => sum + Math.min(group.entries.length, previewSize), 0)
    : count;

  function showResults() {
    if (filters.current && filters.current.getBoundingClientRect().top < 0) {
      filters.current.scrollIntoView();
    }
  }

  function selectCategory(key: string) {
    setCategory(key);
    showResults();
  }

  function clearFilters() {
    setQuery("");
    selectCategory("");
    search.current?.focus();
  }

  return (
    <Box ref={filters}>
      <Box
        backgroundColor="colorBackgroundBody"
        borderBottomColor="colorBorderWeaker"
        borderBottomStyle="solid"
        borderBottomWidth="borderWidth10"
        display="grid"
        gap="space30"
        paddingY="space40"
        position="sticky"
        top="0"
        zIndex="zIndex10"
      >
        <Box
          display="grid"
          gap="space30"
          gridTemplateColumns={["minmax(0, 1fr) 6rem", "minmax(0, 1fr) minmax(0, 12rem) 6rem"]}
        >
          <Box
            as="input"
            {...field}
            aria-label="Search tokens"
            disabled={!hydrated}
            gridColumn={["1 / -1", "auto"]}
            onChange={(event) => {
              setQuery(event.currentTarget.value);
              showResults();
            }}
            placeholder="Search names or values"
            ref={search}
            type="search"
            value={query}
          />
          <Box
            as="select"
            {...field}
            aria-label="Token group"
            disabled={!hydrated}
            onChange={(event) => {
              selectCategory(event.currentTarget.value);
            }}
            value={category}
          >
            <option value="">All groups</option>
            {groups.map(({ key }) => (
              <option key={key} value={key}>
                {groupLabels[key]}
              </option>
            ))}
          </Box>
          <Box
            as="select"
            {...field}
            aria-label="Token theme"
            disabled={!hydrated}
            onChange={(event) => {
              const value = event.currentTarget.value;

              if (value === "light" || value === "dark" || value === "forest") {
                selectTheme(value);
                showResults();
              }
            }}
            value={theme}
          >
            <option value="light">Light</option>
            <option value="dark">Dark</option>
            <option value="forest">Forest</option>
          </Box>
        </Box>
        <Box
          alignItems="center"
          color="colorTextWeak"
          display="flex"
          flexWrap="wrap"
          fontSize="fontSize30"
          gap="space20"
          justifyContent="space-between"
          minHeight="sizeSquare80"
        >
          <Box role="status">
            {compact && `Showing ${visible} of `}
            {count} {count === 1 ? "token" : "tokens"} in {results.length}{" "}
            {results.length === 1 ? "group" : "groups"}
          </Box>
          {filtered ? (
            <Button onPress={clearFilters} variant="link">
              Clear filters
            </Button>
          ) : (
            <Button
              onPress={() => {
                setExpanded(!expanded);
                showResults();
              }}
              variant="link"
            >
              {expanded ? "Show fewer" : "Show all tokens"}
            </Button>
          )}
        </Box>
      </Box>
      {!count && (
        <Box paddingY="space80" textAlign="center">
          <Text fontWeight="fontWeightSemibold">No tokens found</Text>
          <Text color="colorTextWeak">
            Try a shorter name, another group or a value from the selected theme.
          </Text>
        </Box>
      )}
      {results.map(({ entries, key }) => {
        const preview = compact && entries.length > previewSize;

        return (
          <Box as="section" key={key} marginTop="space80">
            <Box
              alignItems="center"
              display="flex"
              flexWrap="wrap"
              gap="space30"
              justifyContent="space-between"
              marginBottom="space40"
            >
              <Text
                as="h3"
                fontSize="fontSize60"
                fontWeight="fontWeightBold"
                lineHeight="lineHeight60"
              >
                {groupLabels[key]}{" "}
                <Box as="span" color="colorTextWeak" fontSize="fontSize40">
                  {entries.length}
                </Box>
              </Text>
              {preview && (
                <Button
                  aria-label={`Show all ${entries.length} ${groupLabels[key].toLowerCase()}`}
                  onPress={() => {
                    selectCategory(key);
                    search.current?.focus();
                  }}
                  scrollMarginTop="12rem"
                  variant="link"
                >
                  Show all {entries.length}
                </Button>
              )}
            </Box>
            {guidance[key] && (
              <Text color="colorTextWeak" marginBottom="space40">
                {guidance[key]}
              </Text>
            )}
            <Box
              as="ul"
              display="grid"
              gap="space40"
              gridTemplateColumns="repeat(auto-fill, minmax(min(100%, 17rem), 1fr))"
              listStyleType="none"
              margin="space0"
              padding="space0"
            >
              {(preview ? entries.slice(0, previewSize) : entries).map((entry) => (
                <TokenCard entry={entry} group={key} key={entry.name} theme={theme} />
              ))}
            </Box>
          </Box>
        );
      })}
    </Box>
  );
}
