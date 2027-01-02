"use client";

import { AutoLinkNode, autoLinkEmailMatcher, autoLinkUrlMatcher } from "@lexical/link";
import { AutoLinkPlugin } from "@lexical/react/LexicalAutoLinkPlugin";
import { LexicalComposer, type InitialConfigType } from "@lexical/react/LexicalComposer";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import {
  ContentEditableElement,
  type ContentEditableElementProps,
} from "@lexical/react/LexicalContentEditable";
import { LexicalErrorBoundary } from "@lexical/react/LexicalErrorBoundary";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { $createParagraphNode, $createTextNode, $getRoot, type LexicalEditor } from "lexical";
import {
  type ComponentProps,
  type JSX,
  type RefObject,
  useContext,
  useImperativeHandle,
  useCallback,
} from "react";
import { useIsSSR } from "react-aria/SSRProvider";
import { splitCssProps, styled } from "../../../styled-system/jsx/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { ComposerContext } from "./composer-context.ts";

export type ChatComposerProps = Omit<BoxProps, "as" | "onChange" | "placeholder"> &
  Omit<ContentEditableElementProps, keyof BoxProps | "editor"> & {
    autoLink?: boolean;
    config: InitialConfigType;
    disabled?: boolean;
    editorInstanceRef?: RefObject<LexicalEditor | null>;
    element?: string;
    initialValue?: string;
    onChange?: ComponentProps<typeof OnChangePlugin>["onChange"];
    placeholder?: string;
  };

const matchers = [autoLinkUrlMatcher, autoLinkEmailMatcher];

const Root = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    _disabled: { backgroundColor: "colorBackground", color: "colorTextWeaker" },
    _focusWithin: { boxShadow: "shadowFocus" },
    "& .insert-chat-paragraph": { margin: "space0", position: "relative" },
    "& [contenteditable]:focus": { outline: "none" },
    "&[hidden]:not([hidden='until-found' i])": { display: "none" },
    borderRadius: { base: "borderRadius20" },
    flexGrow: { base: 1 },
    gridArea: { base: "1 / 1" },
    maxHeight: { base: "size30" },
    overflowY: { base: "auto" },
    paddingX: { base: "space40" },
    paddingY: { base: "space30" },
    position: { base: "relative" },
    transition: {
      base: "background-color 100ms ease-in, box-shadow 100ms ease-in, color 100ms ease-in",
    },
  },
});

function Editable({
  disabled,
  editorInstanceRef,
  ...props
}: Omit<ContentEditableElementProps, "editor" | "disabled"> & {
  disabled: boolean;
  editorInstanceRef?: RefObject<LexicalEditor | null>;
}): JSX.Element {
  const [editor] = useLexicalComposerContext();
  const isSSR = useIsSSR();
  const context = useContext(ComposerContext);
  const setDisabled = context?.setDisabled;
  useImperativeHandle(editorInstanceRef, () => editor, [editor]);
  useImperativeHandle(context?.editor, () => editor, [editor]);

  const attach = useCallback(
    (node: HTMLDivElement | null) => {
      if (node) {
        editor.setEditable(!disabled);
      }

      setDisabled?.(node !== null && disabled);
    },
    [disabled, editor, setDisabled],
  );

  return (
    <ContentEditableElement
      {...props}
      aria-disabled={disabled}
      editor={editor}
      inert={isSSR || props.inert}
      ref={attach}
    />
  );
}

export function ChatComposer({
  ariaMultiline = true,
  autoLink = true,
  children,
  className,
  config,
  disabled = config.editable === false,
  editorInstanceRef,
  element = "CHAT_COMPOSER",
  hidden,
  initialValue,
  onChange,
  placeholder,
  ref,
  style,
  ...props
}: ChatComposerProps): JSX.Element {
  const [styles, attributes] = splitCssProps(props);

  const initialConfig: InitialConfigType = {
    ...config,
    editable: !disabled,
    editorState:
      config.editorState === undefined && initialValue
        ? () => {
            $getRoot().append($createParagraphNode().append($createTextNode(initialValue)));
          }
        : config.editorState,
    nodes: [AutoLinkNode, ...(config.nodes ?? [])],
    theme: { paragraph: "insert-chat-paragraph", ...config.theme },
  };

  return (
    <Root
      {...styles}
      aria-disabled={disabled}
      aria-invalid={props["aria-invalid"]}
      className={className}
      data-paste-element={element}
      hidden={hidden}
      ref={ref}
      style={style}
    >
      <LexicalComposer initialConfig={initialConfig}>
        <Box position="relative">
          <RichTextPlugin
            contentEditable={
              <Editable
                ariaMultiline={ariaMultiline}
                editorInstanceRef={editorInstanceRef}
                tabIndex={disabled ? -1 : 0}
                {...attributes}
                disabled={disabled}
              />
            }
            ErrorBoundary={LexicalErrorBoundary}
            placeholder={
              placeholder ? (
                <Box
                  aria-hidden="true"
                  color={disabled ? "colorTextWeaker" : "colorTextWeak"}
                  data-paste-element={element + "_PLACEHOLDER_WRAPPER"}
                  fontStyle="italic"
                  insetInline="0"
                  pointerEvents="none"
                  position="absolute"
                  top="0"
                  userSelect="none"
                >
                  {placeholder}
                </Box>
              ) : null
            }
          />
        </Box>
        {onChange && <OnChangePlugin onChange={onChange} />}
        <HistoryPlugin />
        {autoLink && <AutoLinkPlugin matchers={matchers} />}
        {children}
      </LexicalComposer>
    </Root>
  );
}
