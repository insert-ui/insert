import { Box } from "@insert-ui/react";
import type { Theme } from "@insert-ui/react/theme";
import { tokenVariable, type TokenEntry } from "./token-catalog.ts";

export function TokenPreview({ entry, group }: { entry: TokenEntry; group: keyof Theme }) {
  const { name, value } = entry;

  switch (group) {
    case "backgroundColors":
    case "dataVisualization":
      return <Box alignSelf="stretch" style={{ backgroundColor: value }} />;
    case "textColors": {
      const backgrounds = entry.pairings.find(({ label }) => label === "Text")?.names;

      const background = backgrounds?.includes("colorBackgroundBody")
        ? "colorBackgroundBody"
        : backgrounds?.[0];

      return background ? (
        <Box
          alignSelf="stretch"
          display="grid"
          fontSize="fontSize80"
          placeItems="center"
          style={{
            backgroundColor: tokenVariable("backgroundColors", background),
            color: value,
          }}
        >
          Aa
        </Box>
      ) : (
        <Box alignSelf="stretch" style={{ backgroundColor: value }} />
      );
    }

    case "borderColors":
      return (
        <Box
          borderRadius="borderRadius30"
          borderStyle="solid"
          borderWidth="borderWidth30"
          height="sizeSquare110"
          marginX="space60"
          style={{ borderColor: value }}
        />
      );
    case "borderWidths":
      return (
        <Box
          borderColor="colorBorderPrimary"
          borderRadius="borderRadius30"
          borderStyle="solid"
          height="sizeSquare110"
          marginX="space60"
          style={{ borderWidth: value }}
        />
      );
    case "boxShadows":
      return (
        <Box
          backgroundColor={
            name.includes("Inverse") ? "colorBackgroundBodyInverse" : "colorBackgroundBody"
          }
          borderRadius="borderRadius20"
          height="sizeSquare110"
          marginX="space80"
          style={{ boxShadow: value }}
        />
      );
    case "colorSchemes":
      return (
        <Box
          as="span"
          padding="space40"
          style={{ background: "Canvas", color: "CanvasText", colorScheme: value }}
          textAlign="center"
        >
          System colors
        </Box>
      );
    case "fonts":
      return (
        <Box fontSize="fontSize60" style={{ fontFamily: value }}>
          Aa 123
        </Box>
      );
    case "fontSizes":
      return <Box style={{ fontSize: value, lineHeight: "normal" }}>Aa</Box>;
    case "fontWeights":
      return (
        <Box fontSize="fontSize60" style={{ fontWeight: value }}>
          Aa 123
        </Box>
      );
    case "lineHeights":
      return (
        <Box
          backgroundColor="colorBackgroundPrimary"
          justifySelf="center"
          style={{ height: value }}
          width="sizeSquare100"
        />
      );
    case "radii":
      return (
        <Box
          backgroundColor="colorBackgroundPrimary"
          justifySelf="center"
          size="sizeSquare140"
          style={{ borderRadius: value }}
        />
      );
    case "sizings":
    case "spacings":
      return (
        <Box
          backgroundColor="colorBackgroundPrimary"
          height="sizeSquare50"
          style={{ width: `max(${value}, -1 * ${value})` }}
        />
      );
    case "zIndices":
      return (
        <Box display="flex" isolation="isolate" justifyContent="center">
          <Box
            backgroundColor="colorBackgroundPrimary"
            borderRadius="borderRadius20"
            size="sizeSquare100"
            style={{ zIndex: Number(value) }}
          />
          <Box
            backgroundColor="colorBackgroundStrongest"
            borderRadius="borderRadius20"
            marginLeft="spaceNegative50"
            marginTop="space40"
            size="sizeSquare100"
            zIndex="zIndex50"
          />
        </Box>
      );
  }
}
