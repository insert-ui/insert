import { Box, Text } from "@insert-ui/react";
import { lightTheme, type Theme } from "@insert-ui/react/theme";
import { token } from "@insert-ui/react/tokens";
import type { CSSProperties, ReactNode } from "react";
import preview from "../../../../apps/storybook/.storybook/preview.tsx";
import metadata from "./metadata.json";

const meta = preview.meta({ title: "Tokens" });

interface TokenEntry {
  name: string;
  value: string;
  variable: string;
}

function readTokens(group: keyof Theme): Array<TokenEntry> {
  return Object.entries<string>(lightTheme[group])
    .map(([name, value]) => ({ name, value, variable: createVariable(group, name) }))
    .toSorted((left, right) => left.name.localeCompare(right.name, "en", { numeric: true }));
}

function createVariable(group: keyof Theme, name: string) {
  // SAFETY: Panda gets its tokens from the theme, so each group and name is also a Panda token.
  return token.var(`${group}.${name}` as Parameters<typeof token.var>[0]);
}

function TokenGrid({
  children,
  group,
  hasValue = false,
}: {
  children: (entry: TokenEntry) => ReactNode;
  group: keyof Theme;
  hasValue?: boolean;
}) {
  return (
    <Box
      as="ul"
      display="grid"
      gap="space50"
      gridTemplateColumns="repeat(auto-fill, minmax(15rem, 1fr))"
      listStyleType="none"
      margin="space0"
      padding="space0"
    >
      {readTokens(group).map((entry) => (
        <Box as="li" key={entry.name}>
          {children(entry)}
          <TokenLabel name={entry.name} value={hasValue ? entry.value : undefined} />
        </Box>
      ))}
    </Box>
  );
}

function TokenLabel({ name, value }: { name: string; value?: string }) {
  return (
    <Text
      fontSize="fontSize20"
      lineHeight="lineHeight20"
      marginTop="space20"
      overflowWrap="anywhere"
    >
      {name}
      {value && (
        <Text as="span" color="colorTextWeak" fontSize="fontSize20" marginLeft="space30">
          {value}
        </Text>
      )}
    </Text>
  );
}

function Swatch({ style }: { style: CSSProperties }) {
  return (
    <Box
      borderColor="colorBorderWeaker"
      borderRadius="borderRadius20"
      borderStyle="solid"
      borderWidth="borderWidth10"
      height="sizeSquare130"
      style={style}
    />
  );
}

function ScaleList({
  children,
  group,
}: {
  children: (entry: TokenEntry) => ReactNode;
  group: keyof Theme;
}) {
  return (
    <Box as="ul" listStyleType="none" margin="space0" padding="space0">
      {readTokens(group).map((entry) => (
        <Box
          alignItems="center"
          as="li"
          columnGap="space50"
          display="grid"
          gridTemplateColumns={["1fr", "15rem minmax(0, 1fr)"]}
          key={entry.name}
          paddingY="space10"
        >
          <TokenLabel name={entry.name} value={entry.value} />
          <Box minWidth="size0" overflow="hidden">
            {children(entry)}
          </Box>
        </Box>
      ))}
    </Box>
  );
}

function Bar({ width }: { width: string }) {
  return <Box backgroundColor="colorBackgroundPrimary" height="sizeSquare40" style={{ width }} />;
}

export const BackgroundColors = meta.story({
  render: () => (
    <TokenGrid group="backgroundColors">
      {({ variable }) => <Swatch style={{ backgroundColor: variable }} />}
    </TokenGrid>
  ),
});

const namesBySource = new Map(metadata.light.map(({ name, sourceName }) => [sourceName, name]));

const textBackgrounds = new Map(
  metadata.light.flatMap(({ name, text_contrast_pairing: pairs }) => {
    const source = pairs?.includes("color-background-body") ? "color-background-body" : pairs?.[0];
    const background = source && namesBySource.get(source);

    return background ? [[name, background]] : [];
  }),
);

export const TextColors = meta.story({
  render: () => (
    <Box display="flex" flexDirection="column" gap="space60">
      <Text maxWidth="size50">
        A token shows as text when its metadata names a background for that text. The other tokens
        show as a color.
      </Text>
      <TokenGrid group="textColors">
        {({ name, variable }) => {
          const background = textBackgrounds.get(name);

          return background ? (
            <Box
              borderColor="colorBorderWeaker"
              borderRadius="borderRadius20"
              borderStyle="solid"
              borderWidth="borderWidth10"
              padding="space40"
              style={{
                backgroundColor: createVariable("backgroundColors", background),
                color: variable,
              }}
            >
              Readable text
            </Box>
          ) : (
            <Swatch style={{ backgroundColor: variable }} />
          );
        }}
      </TokenGrid>
    </Box>
  ),
});

export const BorderColors = meta.story({
  render: () => (
    <TokenGrid group="borderColors">
      {({ variable }) => (
        <Box
          borderRadius="borderRadius20"
          borderStyle="solid"
          borderWidth="borderWidth30"
          height="sizeSquare130"
          style={{ borderColor: variable }}
        />
      )}
    </TokenGrid>
  ),
});

export const DataVisualization = meta.story({
  render: () => (
    <TokenGrid group="dataVisualization">
      {({ variable }) => <Swatch style={{ backgroundColor: variable }} />}
    </TokenGrid>
  ),
});

export const Spacing = meta.story({
  render: () => (
    <Box display="flex" flexDirection="column" gap="space60">
      <Text>Negative tokens show the distance that they pull back.</Text>
      <ScaleList group="spacings">
        {({ variable }) => <Bar width={`max(${variable}, ${variable} * -1)`} />}
      </ScaleList>
    </Box>
  ),
});

export const Sizes = meta.story({
  render: () => (
    <Box display="flex" flexDirection="column" gap="space60">
      <Text>Bars that are wider than the page stop at its edge.</Text>
      <ScaleList group="sizings">{({ variable }) => <Bar width={variable} />}</ScaleList>
    </Box>
  ),
});

export const BorderWidths = meta.story({
  render: () => (
    <TokenGrid group="borderWidths" hasValue>
      {({ variable }) => (
        <Box
          borderColor="colorBorderPrimary"
          borderStyle="solid"
          height="sizeSquare130"
          style={{ borderWidth: variable }}
        />
      )}
    </TokenGrid>
  ),
});

export const Radii = meta.story({
  render: () => (
    <TokenGrid group="radii" hasValue>
      {({ variable }) => (
        <Box
          backgroundColor="colorBackgroundPrimary"
          size="sizeSquare190"
          style={{ borderRadius: variable }}
        />
      )}
    </TokenGrid>
  ),
});

export const Shadows = meta.story({
  render: () => (
    <TokenGrid group="boxShadows">
      {({ name, variable }) => (
        <Box
          backgroundColor={
            name.includes("Inverse") ? "colorBackgroundBodyInverse" : "colorBackgroundBody"
          }
          padding="space60"
        >
          <Box height="sizeSquare130" style={{ boxShadow: variable }} />
        </Box>
      )}
    </TokenGrid>
  ),
});

function TypographySection({ children, title }: { children: ReactNode; title: string }) {
  return (
    <Box as="section">
      <Text
        as="h2"
        fontSize="fontSize60"
        fontWeight="fontWeightSemibold"
        lineHeight="lineHeight60"
        marginBottom="space40"
      >
        {title}
      </Text>
      {children}
    </Box>
  );
}

export const Typography = meta.story({
  render: () => (
    <Box display="flex" flexDirection="column" gap="space90">
      <TypographySection title="Font sizes">
        <ScaleList group="fontSizes">
          {({ variable }) => (
            <Text style={{ fontSize: variable, lineHeight: "normal" }}>Sample text</Text>
          )}
        </ScaleList>
      </TypographySection>
      <TypographySection title="Font weights">
        <ScaleList group="fontWeights">
          {({ variable }) => (
            <Text fontSize="fontSize50" style={{ fontWeight: variable }}>
              Sample text
            </Text>
          )}
        </ScaleList>
      </TypographySection>
      <TypographySection title="Line heights">
        <ScaleList group="lineHeights">
          {({ variable }) => (
            <Box
              backgroundColor="colorBackgroundPrimary"
              style={{ height: variable }}
              width="size10"
            />
          )}
        </ScaleList>
      </TypographySection>
      <TypographySection title="Fonts">
        <ScaleList group="fonts">
          {({ variable }) => (
            <Text fontSize="fontSize50" style={{ fontFamily: variable }}>
              Sample text
            </Text>
          )}
        </ScaleList>
      </TypographySection>
    </Box>
  ),
});
