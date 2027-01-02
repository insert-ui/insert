import type { editor } from "monaco-editor";
import { createRef, useState } from "react";
import { expect, expectTypeOf, test, vi } from "vitest";
import { cdp, page, userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import {
  EditableCodeBlock,
  EditableCodeBlockHeader,
  type EditableCodeBlockProps,
  EditableCodeBlockWrapper,
} from "./index.ts";

test("the header names the editable input and edits can be undone", async () => {
  const change = vi.fn();
  const ref = createRef<HTMLHeadingElement>();

  const root = render(
    <EditableCodeBlockWrapper>
      <EditableCodeBlockHeader as="h2" ref={ref}>
        Account
      </EditableCodeBlockHeader>
      <EditableCodeBlock
        defaultValue="abc"
        height="240px"
        i18nLoadingLabel="Preparing"
        onChange={change}
      />
    </EditableCodeBlockWrapper>,
  );

  expect(root.textContent).toContain("Preparing");
  expect(computed(root.querySelector('[data-element="EDITABLE_CODE_BLOCK"]')!, "height")).toBe(
    "240px",
  );
  const field = page.getByRole("textbox", { name: "Account" });
  await expect.element(field).toBeVisible();
  expect(ref.current?.id).toBeTruthy();
  await userEvent.tab();
  await userEvent.keyboard("{Control>}a{/Control}xyz");
  await expect.poll(() => change.mock.lastCall?.[0]).toBe("xyz");
  await userEvent.keyboard("{Control>}z{/Control}");
  await expect.poll(() => change.mock.lastCall?.[0]).toBe("abc");
  await userEvent.keyboard("{Control>}a{/Control}");
  await cdp().send("Input.imeSetComposition", { selectionEnd: 2, selectionStart: 2, text: "日本" });
  await cdp().send("Input.insertText", { text: "日本語" });
  await expect.poll(() => change.mock.lastCall?.[0]).toBe("日本語");
  await expect.element(field).toHaveFocus();
  expect(
    computed(root.querySelector('[data-element="EDITABLE_CODE_BLOCK"]')!, "outline-style"),
  ).toBe("solid");
}, 20_000);

test("changing a diagnostic preserves focus, selection and scroll", async () => {
  let instance: editor.IStandaloneCodeEditor;

  function Example() {
    const [error, setError] = useState(false);

    return (
      <>
        <button onClick={() => setError(!error)} type="button">
          Toggle
        </button>
        <EditableCodeBlock
          aria-label="Script"
          defaultValue={"sample\n".repeat(100)}
          height="150px"
          i18nLoadingLabel="Loading"
          id="entry"
          inlineErrorHoverMessage={{ value: "Use a string" }}
          inlineErrorRange={
            error
              ? { endColumn: 4, endLineNumber: 40, startColumn: 1, startLineNumber: 40 }
              : undefined
          }
          onMount={(ed) => {
            instance = ed;
          }}
        />
      </>
    );
  }

  render(<Example />);
  await expect
    .element(page.getByRole("textbox", { name: "Script" }))
    .toHaveAttribute("id", "entry");
  instance!.focus();
  instance!.setSelection({ endColumn: 4, endLineNumber: 40, startColumn: 1, startLineNumber: 40 });
  instance!.setScrollTop(740);
  const selection = instance!.getSelection();
  const toggle = document.querySelector("button")!;
  toggle.click();
  await expect
    .element(page.getByRole("status").filter({ hasText: "Use a string" }))
    .toBeInTheDocument();
  await expect.poll(() => document.querySelector(".insert-editor-gutter")).toBeTruthy();
  expect(computed(document.querySelector(".insert-editor-gutter")!, "background-image")).toContain(
    "data:image/svg+xml",
  );
  expect(computed(document.querySelector(".insert-editor-error")!, "background-color")).toBe(
    "rgba(255, 0, 0, 0.3)",
  );
  expect(instance!.getSelection()).toEqual(selection);
  expect(instance!.getScrollTop()).toBe(740);
  expect(instance!.hasTextFocus()).toBe(true);
  toggle.click();
  await expect.poll(() => document.querySelector(".insert-editor-gutter")).toBeNull();
});

test("explicit labels, read-only input, style overrides and hidden parts", async () => {
  const wrapper = createRef<HTMLDivElement>();
  const editorRef = createRef<HTMLDivElement>();
  const change = vi.fn();
  render(
    <>
      <h2 id="external">External</h2>
      <EditableCodeBlockWrapper element="CUSTOM" padding="space50" ref={wrapper}>
        <EditableCodeBlockHeader display="flex" hidden>
          Hidden
        </EditableCodeBlockHeader>
        <EditableCodeBlock
          aria-labelledby="external"
          borderRadius="borderRadius0"
          defaultValue="locked"
          height="200px"
          i18nLoadingLabel="Loading"
          onChange={change}
          readOnly
          ref={editorRef}
        />
      </EditableCodeBlockWrapper>
    </>,
  );
  const field = page.getByRole("textbox", { name: "External" });
  await expect.element(field).toBeVisible();
  expect(wrapper.current?.dataset.element).toBe("CUSTOM");
  expect(computed(wrapper.current!, "padding")).toBe("16px");
  expect(computed(wrapper.current!.querySelector("h3")!, "display")).toBe("none");
  expect(computed(editorRef.current!, "border-radius")).toBe("0px");
  await userEvent.tab();
  await userEvent.keyboard("x");
  expect(change).not.toHaveBeenCalled();
});

test("display overrides respect the hidden attribute", () => {
  const root = render(
    <EditableCodeBlockWrapper display="grid" hidden>
      <EditableCodeBlock aria-label="Code" display="flex" hidden i18nLoadingLabel="Preparing" />
    </EditableCodeBlockWrapper>,
  );

  expect(root.textContent).toContain("Preparing");
  expect(computed(root, "display")).toBe("none");
  expect(computed(root.firstElementChild!, "display")).toBe("none");
});

test("a native label focuses the matching input", async () => {
  render(
    <>
      <label htmlFor="sample">Example code</label>
      <EditableCodeBlock aria-required height="180px" i18nLoadingLabel="Loading" id="sample" />
    </>,
  );
  const input = page.getByRole("textbox", { name: "Example code" });
  await expect.element(input).toHaveAttribute("aria-required", "true");
  await page.getByText("Example code").click();
  await expect.element(input).toHaveFocus();
});

function Files() {
  const [errorId, setErrorId] = useState<string | undefined>("code-error");
  const [path, setPath] = useState("first.js");

  return (
    <EditableCodeBlockWrapper>
      <button onClick={() => setPath("next.js")} type="button">
        Next
      </button>
      <button onClick={() => setErrorId("new-error")} type="button">
        Change
      </button>
      <button onClick={() => setErrorId(undefined)} type="button">
        Remove
      </button>
      <span id="new-error">Expected a string</span>
      <span id="hint">Use JavaScript</span>
      <span id="code-error">Check this line</span>
      <EditableCodeBlockHeader>{path}</EditableCodeBlockHeader>
      <EditableCodeBlock
        aria-describedby="hint"
        aria-errormessage={errorId}
        height="160px"
        i18nLoadingLabel="Preparing"
        id="source"
        inlineErrorRange={{ endColumn: 2, endLineNumber: 1, startColumn: 1, startLineNumber: 1 }}
        path={path}
      />
    </EditableCodeBlockWrapper>
  );
}

test("switching models keeps the label, description and native input id", async () => {
  render(<Files />);
  await expect.element(page.getByRole("textbox", { name: "first.js" })).toBeVisible();
  await page.getByRole("button", { name: "Next" }).click();
  const field = page.getByRole("textbox", { name: "next.js" });

  await expect.element(field).toHaveAttribute("id", "source");
  await expect.element(field).toHaveAttribute("aria-invalid", "true");
  await expect.element(field).toHaveAttribute("aria-errormessage", "code-error");
  await expect.element(field).toHaveAccessibleDescription("Use JavaScript");
  await page.getByRole("button", { name: "Change" }).click();
  await expect.element(field).toHaveAttribute("aria-errormessage", "new-error");
  await page.getByRole("button", { name: "Remove" }).click();
  await expect.element(field).not.toHaveAttribute("aria-errormessage");
  await expect.element(field).toHaveAccessibleDescription("Use JavaScript");
});

test.each([
  [undefined, undefined, 240, 400],
  ["100%", "100%", 240, 400],
  ["50%", "75%", 120, 300],
  [180, 320, 180, 320],
] as const)(
  "size %s by %s stays fixed through loading and mount",
  async (height, width, expectedHeight, expectedWidth) => {
    const mounted = vi.fn();

    const parent = render(
      <div style={{ height: 240, width: 400 }}>
        <EditableCodeBlock
          aria-label="Source"
          height={height}
          i18nLoadingLabel="Cargando código"
          onMount={(instance) => mounted(instance.getLayoutInfo())}
          width={width}
        />
      </div>,
    );

    const loading = parent.querySelector('[role="status"]:has(svg)')!;

    expect(loading.textContent).toBe("Cargando código");
    expect(loading.clientHeight).toBe(expectedHeight);
    expect(loading.clientWidth).toBe(expectedWidth);
    await expect.element(page.getByRole("textbox", { name: "Source" })).toBeVisible();
    await expect
      .poll(() => mounted.mock.calls[0]?.[0])
      .toMatchObject({ height: expectedHeight, width: expectedWidth });
    const editorRoot = parent.querySelector(".monaco-editor")!;

    expect(editorRoot.clientHeight).toBe(expectedHeight);
    expect(editorRoot.clientWidth).toBe(expectedWidth);
  },
);

test("style shorthands size the loading status and editor unless dimensions override them", async () => {
  const root = render(
    <div style={{ height: 240, width: 400 }}>
      <EditableCodeBlock aria-label="Tokens" h="size20" i18nLoadingLabel="Preparing" w="size30" />
      <EditableCodeBlock
        aria-label="Dimensions"
        h="size20"
        height={140}
        i18nLoadingLabel="Preparing"
        style={{ width: 280 }}
        w="size30"
        width={320}
      />
    </div>,
  );

  const [tokens, dimensions] = root.querySelectorAll('[role="status"]:has(svg)');

  expect(tokens?.getBoundingClientRect()).toMatchObject({ height: 192, width: 296 });
  expect(dimensions?.getBoundingClientRect()).toMatchObject({ height: 140, width: 280 });

  const editors = root.getElementsByClassName("monaco-editor");

  await expect
    .poll(() => editors[0]?.getBoundingClientRect())
    .toMatchObject({ height: 192, width: 296 });
  await expect
    .poll(() => editors[1]?.getBoundingClientRect())
    .toMatchObject({ height: 140, width: 280 });
});

test("breakpoint-only size keeps the default below the breakpoint", async () => {
  await page.viewport(399, 600);

  const root = render(
    <div style={{ height: 240, width: 400 }}>
      <EditableCodeBlock
        aria-label="Responsive"
        i18nLoadingLabel="Preparing"
        size={{ sm: "size20" }}
      />
    </div>,
  );

  await expect.element(page.getByRole("textbox", { name: "Responsive" })).toBeVisible();
  const editorRoot = root.querySelector(".monaco-editor")!;

  await expect
    .poll(() => editorRoot.getBoundingClientRect())
    .toMatchObject({ height: 240, width: 400 });
  await page.viewport(400, 600);
  await expect
    .poll(() => editorRoot.getBoundingClientRect())
    .toMatchObject({ height: 192, width: 192 });
});

test("apps must supply the loading label", () => {
  expectTypeOf<Pick<EditableCodeBlockProps, "i18nLoadingLabel">>().toEqualTypeOf<{
    i18nLoadingLabel: string;
  }>();
});
