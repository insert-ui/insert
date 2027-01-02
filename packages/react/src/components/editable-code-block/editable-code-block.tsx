"use client";

import type { EditorProps, OnMount } from "@monaco-editor/react";
import type { editor, IMarkdownString, IRange } from "monaco-editor";
import { type JSX, useContext, lazy, Suspense, useCallback, useState } from "react";
import { useIsSSR } from "react-aria/SSRProvider";
import { styled } from "../../../styled-system/jsx/index.js";
import { token } from "../../../styled-system/tokens/index.js";
import { Box, type BoxProps } from "../box/index.ts";
import { ScreenReaderOnly } from "../screen-reader-only/index.ts";
import { Spinner } from "../spinner/index.ts";
import { HeaderId } from "./editable-code-block-wrapper.tsx";

const Editor = /* @__PURE__ */ lazy(async () => (await import("./monaco.ts")).loadEditor());

const EditorContainer = /* @__PURE__ */ styled(Box<"div">, {
  base: { height: "[100%]", width: "[100%]" },
});

const Loading = /* @__PURE__ */ styled(Box<"div">, {
  base: {
    alignItems: "center",
    display: "flex",
    height: "[100%]",
    justifyContent: "center",
    width: "[100%]",
  },
});

type EditorInput = Omit<
  EditorProps,
  "wrapperProps" | "className" | "loading" | "theme" | "options"
>;

export type EditableCodeBlockProps = EditorInput &
  Omit<BoxProps, keyof EditorInput | "as" | "children" | "dangerouslySetInnerHTML"> & {
    element?: string;
    folding?: boolean;
    i18nLoadingLabel: string;
    indentationGuide?: boolean;
    inlineErrorHoverMessage?: IMarkdownString | Array<IMarkdownString> | null;
    inlineErrorIsWholeLine?: boolean;
    inlineErrorRange?: IRange;
    lineNumbers?: "on" | "off";
    readOnly?: boolean;
    scrollBeyondLastLine?: boolean;
    showMinimap?: boolean;
  };

export function EditableCodeBlock({
  "aria-describedby": describedBy,
  "aria-errormessage": errorMessage,
  "aria-invalid": invalid,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  "aria-required": required,
  beforeMount,
  defaultLanguage,
  defaultPath,
  defaultValue,
  element = "EDITABLE_CODE_BLOCK",
  folding = true,
  height,
  i18nLoadingLabel,
  id,
  indentationGuide = true,
  inlineErrorHoverMessage,
  inlineErrorIsWholeLine = true,
  inlineErrorRange,
  keepCurrentModel,
  language,
  line,
  lineNumbers = "on",
  onChange,
  onMount,
  onValidate,
  overrideServices,
  path,
  readOnly = false,
  saveViewState,
  scrollBeyondLastLine = false,
  showMinimap = false,
  style,
  value,
  width,
  ...props
}: EditableCodeBlockProps): JSX.Element {
  const headerId = useContext(HeaderId);
  const isSSR = useIsSSR();

  const [mounted, setMounted] = useState<{
    instance: editor.IStandaloneCodeEditor;
    rightLane: editor.OverviewRulerLane;
  }>();

  const name = labelledBy ?? (label ? undefined : headerId);

  const connectInput = useCallback(
    (node: HTMLElement | null) => {
      if (!node || !mounted) {
        return;
      }

      const { instance, rightLane } = mounted;
      const errors = instance.createDecorationsCollection();

      // Monaco replaces its textarea when it switches files.
      function connectModel() {
        const input = instance.getDomNode()?.querySelector("textarea.inputarea");

        if (!input) {
          return;
        }

        for (const [key, attr] of Object.entries({
          "aria-describedby": describedBy,
          "aria-errormessage": errorMessage,
          "aria-invalid": invalid ?? (inlineErrorRange ? true : undefined),
          "aria-labelledby": name,
          id,
        })) {
          if (attr == null) {
            input.removeAttribute(key);
          } else {
            input.setAttribute(key, String(attr));
          }
        }

        if (inlineErrorRange) {
          errors.set([
            {
              options: {
                className: "insert-editor-error",
                glyphMarginClassName: "insert-editor-gutter",
                glyphMarginHoverMessage: inlineErrorHoverMessage,
                hoverMessage: inlineErrorHoverMessage,
                isWholeLine: inlineErrorIsWholeLine,
                overviewRuler: { color: "#b82430", position: rightLane },
              },
              range: inlineErrorRange,
            },
          ]);
        }
      }

      connectModel();
      const listener = instance.onDidChangeModel(connectModel);

      return () => {
        listener.dispose();
        errors.clear();
      };
    },
    [
      mounted,
      id,
      name,
      describedBy,
      errorMessage,
      invalid,
      inlineErrorRange,
      inlineErrorHoverMessage,
      inlineErrorIsWholeLine,
    ],
  );

  const handleMount: OnMount = (instance, monaco) => {
    instance.layout();
    setMounted({ instance, rightLane: monaco.editor.OverviewRulerLane.Right });
    onMount?.(instance, monaco);
  };

  const loading = (
    <Loading role="status">
      <Spinner color="colorTextPrimaryWeak" decorative />
      <ScreenReaderOnly>{i18nLoadingLabel}</ScreenReaderOnly>
    </Loading>
  );

  const messages = Array.isArray(inlineErrorHoverMessage)
    ? inlineErrorHoverMessage
    : [inlineErrorHoverMessage];

  return (
    <EditorContainer
      _focusWithin={{
        outline: "2px solid token(borderColors.colorBorderInverse)",
        outlineOffset: "-2px",
      }}
      borderRadius="borderRadius10"
      data-element={element}
      overflow="hidden"
      style={{ height, width, ...style }}
      {...{
        "& .insert-editor-error": { backgroundColor: "[rgba(255,0,0,0.3)]" },
        "& .insert-editor-gutter": {
          backgroundImage:
            "url(data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgdmlld0JveD0iMCAwIDIwIDIwIj4KICA8cGF0aCBmaWxsPSIjRjIyRjQ2IiBmaWxsLXJ1bGU9ImV2ZW5vZGQiIGQ9Ik0xMS4yNDcyMzAxLDIuNTE2NjE5NjEgTDE3LjQ4MzM4MDQsOC43NTI3Njk5MyBDMTguMTcyMjA2NSw5LjQ0MTU5NjA4IDE4LjE3MjIwNjUsMTAuNTU4NDAzOSAxNy40ODMzODA0LDExLjI0NzIzMDEgTDExLjI0NzIzMDEsMTcuNDgzMzgwNCBDMTAuNTU4NDAzOSwxOC4xNzIyMDY1IDkuNDQxNTk2MDgsMTguMTcyMjA2NSA4Ljc1Mjc2OTkzLDE3LjQ4MzM4MDQgTDIuNTE2NjE5NjEsMTEuMjQ3MjMwMSBDMS44Mjc3OTM0NiwxMC41NTg0MDM5IDEuODI3NzkzNDYsOS40NDE1OTYwOCAyLjUxNjYxOTYxLDguNzUyNzY5OTMgTDguNzUyNzY5OTMsMi41MTY2MTk2MSBDOS40NDE1OTYwOCwxLjgyNzc5MzQ2IDEwLjU1ODQwMzksMS44Mjc3OTM0NiAxMS4yNDcyMzAxLDIuNTE2NjE5NjEgWiBNMTAsMTIgQzkuNDQ3NzE1MjUsMTIgOSwxMi40NDc3MTUzIDksMTMgQzksMTMuNTUyMjg0NyA5LjQ0NzcxNTI1LDE0IDEwLDE0IEMxMC41NTIyODQ3LDE0IDExLDEzLjU1MjI4NDcgMTEsMTMgQzExLDEyLjQ0NzcxNTMgMTAuNTUyMjg0NywxMiAxMCwxMiBaIE0xMC4wMTAxMTA0LDcgTDkuOTg5NzQ2NzEsNyBDOS4zODU2MjUxNSw3IDguOTE3MjYxMjUsNy41OTIzNjEyNSA5LjAxMjI5MTYxLDguMjQzOTU4NjIgTDkuNDM5OTI4MjEsMTAuNDgxNjgzOSBDOS40ODA2NTU1MSwxMC43Nzc4NjQ1IDkuNzE4MjMxNCwxMSA5Ljk5NjUzNDU5LDExIEwxMC4wMDMzMjI1LDExIEMxMC4yODE2MjU3LDExIDEwLjUxOTIwMTUsMTAuNzc3ODY0NSAxMC41NTk5Mjg4LDEwLjQ4MTY4MzkgTDEwLjk4NzU2NTQsOC4yNDM5NTg2MiBDMTEuMDgyNTk1OCw3LjU5MjM2MTI1IDEwLjYyMTAxOTgsNy4wMDc0MDQ1MiAxMC4wMTAxMTA0LDcgWiIvPgo8L3N2Zz4K)",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        },
        "& .monaco-hover-content": { fontFamily: "fontFamilyText" },
        '&[hidden]:not([hidden="until-found" i])': { display: "none!" },
      }}
      {...props}
    >
      <ScreenReaderOnly ref={connectInput} role="status">
        {inlineErrorRange ? messages.map((message) => message?.value).join(" ") : ""}
      </ScreenReaderOnly>
      {isSSR ? (
        loading
      ) : (
        <Suspense fallback={loading}>
          <Editor
            {...{
              beforeMount,
              defaultLanguage,
              defaultPath,
              defaultValue,
              keepCurrentModel,
              language,
              line,
              onChange,
              onValidate,
              overrideServices,
              path,
              saveViewState,
              value,
            }}
            loading={loading}
            onMount={handleMount}
            options={{
              ariaLabel: label ?? "",
              ariaRequired: required === true || required === "true",
              domReadOnly: readOnly,
              editContext: false,
              folding,
              fontFamily: token.var("fonts.fontFamilyCode"),
              glyphMargin: !!inlineErrorRange,
              guides: { indentation: indentationGuide },
              lineHeight: 20,
              lineNumbers,
              minimap: { enabled: showMinimap },
              readOnly,
              scrollBeyondLastLine,
            }}
            theme="insert-night-owl"
          />
        </Suspense>
      )}
    </EditorContainer>
  );
}
