import { Box, Button, Text } from "@insert-ui/react";
import { Fragment, memo, useState } from "react";
import type { ThemeName } from "../example-theme.ts";
import type { TokenEntry, TokenGroup } from "./token-catalog.ts";
import { TokenPreview } from "./token-preview.tsx";

export const TokenCard = memo(function TokenCard({
  entry,
  group,
  theme,
}: {
  entry: TokenEntry;
  group: TokenGroup["key"];
  theme: ThemeName;
}) {
  const [showPairs, setShowPairs] = useState(false);
  const [feedback, setFeedback] = useState("");
  const { alternate, description, name, pairings, value, variable } = entry;

  async function copyName() {
    try {
      await navigator.clipboard.writeText(name);
      setFeedback("Copied");
    } catch {
      setFeedback("Copy failed. Select the name to copy it.");
    }
  }

  return (
    <Box
      as="li"
      borderColor="colorBorderWeaker"
      borderRadius="borderRadius30"
      borderStyle="solid"
      borderWidth="borderWidth10"
      fontSize="fontSize30"
      lineHeight="lineHeight40"
      overflowWrap="anywhere"
    >
      <Box
        alignItems="center"
        aria-hidden
        backgroundColor="colorBackgroundBody"
        borderBottomColor="colorBorderWeaker"
        borderBottomStyle="solid"
        borderBottomWidth="borderWidth10"
        borderTopLeftRadius="borderRadius30"
        borderTopRightRadius="borderRadius30"
        color="colorText"
        data-panda-theme={theme}
        display="grid"
        gridTemplateColumns="minmax(0,1fr)"
        height="size10"
        overflow="hidden"
        textAlign="center"
      >
        <TokenPreview entry={entry} group={group} />
      </Box>
      <Box display="grid" gap="space30" gridTemplateColumns="minmax(0,1fr)" padding="space50">
        <Box alignItems="center" display="flex" gap="space30" justifyContent="space-between">
          <Text
            as="code"
            fontFamily="fontFamilyCode"
            fontSize="fontSize30"
            fontWeight="fontWeightSemibold"
            overflowWrap="anywhere"
          >
            {name.split(/(?=[A-Z])/).map((part, index) => (
              <Fragment key={index}>
                {index > 0 && <wbr />}
                {part}
              </Fragment>
            ))}
          </Text>
          <Box
            _focusVisible={{ boxShadow: "shadowFocus" }}
            _hover={{ backgroundColor: "colorBackgroundPrimaryWeakest" }}
            aria-label={`Copy ${name}`}
            as="button"
            backgroundColor="colorBackgroundBody"
            borderRadius="borderRadius20"
            borderWidth="borderWidth0"
            color="colorTextLink"
            cursor="pointer"
            display="grid"
            flexShrink={0}
            fontFamily="fontFamilyText"
            fontWeight="fontWeightMedium"
            minHeight="sizeSquare100"
            onBlur={() => {
              setFeedback("");
            }}
            onClick={() => {
              void copyName();
            }}
            placeItems="center"
            scrollMarginTop="12rem"
            title="Copy token name"
            type="button"
          >
            Copy
          </Box>
        </Box>
        <Box color="colorTextWeak" display={feedback ? "block" : "contents"} role="status">
          {feedback}
        </Box>
        <Box as="code" fontFamily="fontFamilyCode">
          {alternate && <strong>{alternate} · </strong>}
          {value}
        </Box>
        <Box as="code" color="colorTextWeak" fontFamily="fontFamilyCode">
          {variable}
        </Box>
        {description && <Box>{description}</Box>}
        {pairings.length > 0 && (
          <Box>
            <Button
              aria-expanded={showPairs}
              onPress={() => {
                setShowPairs(!showPairs);
              }}
              scrollMarginTop="12rem"
              variant="link"
            >
              {showPairs ? "Hide" : "Show"}{" "}
              {theme === "forest" ? "Light theme contrast pairs" : "contrast pairs"}
            </Button>
            {showPairs &&
              pairings.map(({ label, names }) => (
                <Box key={label} marginTop="space30">
                  <strong>{label}</strong>
                  <Box fontFamily="fontFamilyCode">{names.join(", ")}</Box>
                </Box>
              ))}
          </Box>
        )}
      </Box>
    </Box>
  );
});
