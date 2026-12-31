import { Box } from "@insert-ui/react";
import { SugarHigh } from "sugar-high/core";
import { tokenize as javascript } from "sugar-high/lang/javascript";
import { tokenize as typescript } from "sugar-high/lang/typescript";

const languages = new Map([
  ["js", javascript],
  ["jsx", javascript],
  ["javascript", javascript],
  ["ts", typescript],
  ["tsx", typescript],
  ["typescript", typescript],
]);

function highlight(code: string, language: string) {
  const tokenize = languages.get(language.toLowerCase());

  if (!tokenize) {
    return code;
  }

  return tokenize(code, {}).map(([type, value], index) => {
    switch (SugarHigh.TokenTypes[type]) {
      case "keyword":
        return (
          <Box as="span" color="colorTextDecorative40" key={index}>
            {value}
          </Box>
        );
      case "class":
      case "entity":
        return (
          <Box as="span" color="colorTextDecorative20" key={index}>
            {value}
          </Box>
        );
      case "string":
        return (
          <Box as="span" color="colorTextDecorative30" key={index}>
            {value}
          </Box>
        );
      case "property":
        return (
          <Box as="span" color="colorTextLinkStrong" key={index}>
            {value}
          </Box>
        );
      case "comment":
        return (
          <Box as="span" color="colorTextWeak" key={index}>
            {value}
          </Box>
        );
      default:
        return value;
    }
  });
}

export function CodeBlock({ code, language = "" }: { code: string; language?: string }) {
  return (
    <Box
      _focusVisible={{ boxShadow: "shadowFocus" }}
      as="pre"
      backgroundColor="colorBackgroundWeak"
      borderRadius="borderRadius30"
      fontFamily="fontFamilyCode"
      fontSize="fontSize30"
      fontVariantLigatures="none"
      lineHeight="lineHeight40"
      margin="space0"
      outline="2px solid transparent"
      overflowX="auto"
      padding="space50"
      // Safari does not let keyboard users scroll a region that cannot take focus.
      tabIndex={0}
    >
      <code>{highlight(code, language)}</code>
    </Box>
  );
}
