"use client";

import IconCopy from "@tabler/icons-react/icons/IconCopy";
import IconExternalLink from "@tabler/icons-react/icons/IconExternalLink";
import { type JSX, useMemo, useRef, useState } from "react";
import { cva } from "../../../styled-system/css/index.js";
import { styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { Button } from "../button/index.ts";
import { Icon } from "../icon/index.ts";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";
import { Tooltip, TooltipTrigger } from "../tooltip/index.ts";
import { highlight, type Language } from "./highlight.tsx";

export type CodeBlockProps = Omit<BoxProps, "as" | "children" | "dangerouslySetInnerHTML"> & {
  code: string;
  copyTextFormatter?: (code: string) => string;
  element?: string;
  i18nCopyLabelAfter: string;
  i18nCopyLabelBefore: string;
  i18nCopyLabelError: string;
  language: Language;
  maxLines?: number;
  showLineNumbers?: boolean;
  variant?: "single-line" | "multi-line";
  wrapLines?: boolean;
} & (
    | { externalLink: string; i18nLinkLabel: string }
    | { externalLink?: never; i18nLinkLabel?: never }
  );

const styles = /* @__PURE__ */ cva({
  base: {
    '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
    backgroundColor: "colorBackgroundBodyInverse",
    color: "colorTextInverse",
    display: "grid",
    padding: "space70",
  },
  variants: {
    variant: {
      "multi-line": {
        gridTemplateAreas: '"actions" "code"',
        gridTemplateColumns: "minmax(0, 1fr)",
        paddingBottom: "space90",
        paddingTop: "space50",
        rowGap: "space20",
      },
      "single-line": {
        borderRadius: "borderRadius20",
        columnGap: "space40",
        gridTemplateAreas: '"code actions"',
        gridTemplateColumns: "minmax(0, 1fr) auto",
        paddingY: "space60",
      },
    },
  },
});

const Root = /* @__PURE__ */ styled(Box<"div">, styles);

function CopyButton({
  code,
  copyTextFormatter,
  element,
  i18nCopyLabelAfter,
  i18nCopyLabelBefore,
  i18nCopyLabelError,
}: Pick<
  CodeBlockProps,
  | "code"
  | "copyTextFormatter"
  | "element"
  | "i18nCopyLabelAfter"
  | "i18nCopyLabelBefore"
  | "i18nCopyLabelError"
>): JSX.Element {
  const [isOpen, setOpen] = useState(false);
  const [feedback, setFeedback] = useState<string>();
  const timer = useRef<number>(undefined);

  async function copy(target: Element) {
    const text = copyTextFormatter ? copyTextFormatter(code) : code;

    try {
      await navigator.clipboard.writeText(text);
      setFeedback(i18nCopyLabelAfter);
    } catch {
      setFeedback(i18nCopyLabelError);
    }

    if (target.matches(":focus, :hover")) {
      setOpen(true);
    }

    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setFeedback(undefined), 1500);
  }

  const label = feedback ?? i18nCopyLabelBefore;

  return (
    <TooltipTrigger isOpen={isOpen} onOpenChange={setOpen}>
      <Button
        data-element={element}
        onPress={({ target }) => void copy(target)}
        size="icon_small"
        variant="inverse"
      >
        <Icon decorative icon={IconCopy} />
        <ScreenReaderOnly aria-live="polite">{label}</ScreenReaderOnly>
      </Button>
      <Tooltip>{label}</Tooltip>
    </TooltipTrigger>
  );
}

export function CodeBlock({
  code,
  copyTextFormatter,
  element = "CODE_BLOCK",
  externalLink,
  i18nCopyLabelAfter,
  i18nCopyLabelBefore,
  i18nCopyLabelError,
  i18nLinkLabel,
  language,
  maxLines,
  showLineNumbers,
  variant = "multi-line",
  wrapLines,
  ...props
}: CodeBlockProps): JSX.Element {
  const lines = useMemo(() => highlight(code, language), [code, language]);

  return (
    <Root data-element={element} variant={variant} {...props}>
      <Box
        alignItems="center"
        columnGap="space40"
        display="flex"
        gridArea="actions"
        justifyContent="flex-end"
      >
        <CopyButton
          code={code}
          copyTextFormatter={copyTextFormatter}
          element={element + "_COPY_BUTTON"}
          i18nCopyLabelAfter={i18nCopyLabelAfter}
          i18nCopyLabelBefore={i18nCopyLabelBefore}
          i18nCopyLabelError={i18nCopyLabelError}
        />
        {externalLink && (
          <TooltipTrigger>
            <Button
              as="a"
              data-element={element + "_EXTERNAL_LINK"}
              href={externalLink}
              size="icon_small"
              target="_blank"
              variant="inverse"
            >
              <Icon decorative icon={IconExternalLink} />
              <ScreenReaderOnly>{i18nLinkLabel}</ScreenReaderOnly>
            </Button>
            <Tooltip>{i18nLinkLabel}</Tooltip>
          </TooltipTrigger>
        )}
      </Box>
      <Box
        _focusVisible={{
          boxShadow: "shadowFocusInverseInset",
          outline: "2px solid transparent",
          outlineOffset: "-2px",
        }}
        alignSelf="center"
        as="pre"
        data-element={element + "_CONTENT"}
        dir="ltr"
        display={maxLines ? "[-webkit-box]" : undefined}
        fontFamily="fontFamilyCode"
        gridArea="code"
        lineHeight="lineHeight40"
        margin="space0"
        overflow="auto"
        overflowWrap={wrapLines ? "anywhere" : undefined}
        paddingLeft={showLineNumbers ? "space110" : undefined}
        style={maxLines ? { WebkitBoxOrient: "vertical", WebkitLineClamp: maxLines } : undefined}
        tabIndex={0}
        tabSize="4"
        whiteSpace={wrapLines ? "pre-wrap" : "pre"}
        {...{
          "& .comment, & .prolog": { color: "colorTextInverseWeak", fontStyle: "italic" },
          "& .function, & .class-name, & .builtin": { fontWeight: "fontWeightBold" },
          "& .keyword, & .operator, & .tag, & .number, & .boolean, & .property": {
            color: "colorTextInverseNew",
          },
          "& .string, & .attr-value, & .char": { color: "colorTextInverseWeak" },
        }}
      >
        <Box as="code" className={"language-" + language} fontFamily="fontFamilyCode">
          {lines.map((line, index) => (
            <Box
              as="span"
              data-line={showLineNumbers ? index + 1 : undefined}
              key={index}
              {...{
                "&[data-line]::before": {
                  boxSizing: "border-box",
                  color: "colorTextInverseWeak",
                  content: "attr(data-line)",
                  display: "inline-block",
                  marginLeft: "spaceNegative110",
                  paddingRight: "space30",
                  textAlign: "right",
                  userSelect: "none",
                  width: "[token(spacings.space110)]",
                },
              }}
            >
              {line}
              {index < lines.length - 1 && "\n"}
            </Box>
          ))}
        </Box>
      </Box>
    </Root>
  );
}
