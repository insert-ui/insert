import { createRef } from "react";
import { expect, expectTypeOf, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import {
  CodeBlock,
  type CodeBlockProps,
  CodeBlockHeader,
  CodeBlockTab,
  CodeBlockTabList,
  CodeBlockTabPanel,
  CodeBlockWrapper,
} from "./index.ts";

test("numbered, limited code stays selectable and copies the full formatted source", async () => {
  const code = "const a = '<button>';\n\n/* two\nlines */";
  const ref = createRef<HTMLDivElement>();

  const root = render(
    <CodeBlockWrapper data-target>
      <CodeBlockHeader>Example.js</CodeBlockHeader>
      <CodeBlock
        code={code}
        copyTextFormatter={(text) => text.toUpperCase()}
        externalLink="https://example.com"
        i18nCopyLabelAfter="¡Copiado!"
        i18nCopyLabelBefore="Copy code block"
        i18nCopyLabelError="Copy failed. Select and copy the code manually."
        i18nLinkLabel="Abrir código en otra página"
        language="javascript"
        maxLines={2}
        ref={ref}
        showLineNumbers
      />
    </CodeBlockWrapper>,
  );

  await expect.element(page.getByRole("heading", { level: 3 })).toHaveTextContent("Example.js");
  const pre = root.querySelector("pre")!;
  expect(pre.scrollHeight).toBeGreaterThan(pre.clientHeight);
  expect(computed(ref.current!, "display")).toBe("grid");
  expect(computed(ref.current!, "padding")).toBe("16px 24px 32px");
  expect(computed(root.querySelector("h3")!, "padding")).toBe("16px 24px");
  expect(pre.textContent).toBe(code);
  expect(pre.querySelector("button")).toBeNull();
  expect(computed(pre.querySelector(".keyword")!, "color")).not.toBe(computed(pre, "color"));
  expect(getComputedStyle(pre.querySelector("[data-line]")!, "::before").content).toBe('"1"');
  window.getSelection()?.selectAllChildren(pre);
  expect(window.getSelection()?.toString()).toBe(code);
  const link = page.getByRole("link", { name: "Abrir código en otra página" });
  await expect.element(link).toHaveAttribute("target", "_blank");
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();

  try {
    page.getByRole("button").element().focus();
    await userEvent.keyboard("{Enter}");
    await expect.element(page.getByRole("button", { name: "¡Copiado!" })).toHaveFocus();
    await expect.element(page.getByRole("tooltip")).toHaveTextContent("¡Copiado!");
    expect(write).toHaveBeenCalledWith(code.toUpperCase());
  } finally {
    write.mockRestore();
  }
});

test("a rejected write reports failure and leaves the source available", async () => {
  const root = render(
    <CodeBlock
      code="$ curl"
      i18nCopyLabelAfter="¡Copiado!"
      i18nCopyLabelBefore="Copiar comando"
      i18nCopyLabelError="Selecciona el comando"
      language="shell"
      variant="single-line"
    />,
  );

  const write = vi.spyOn(navigator.clipboard, "writeText").mockRejectedValue(new Error("Denied"));

  try {
    await page.getByRole("button", { name: "Copiar comando" }).click();
    await expect.element(page.getByRole("button", { name: "Selecciona el comando" })).toBeVisible();
    await expect.element(page.getByRole("tooltip")).toHaveTextContent("Selecciona el comando");
    expect(root.querySelector("code")?.textContent).toBe("$ curl");
    await expect.element(page.getByRole("button", { name: "Copiar comando" })).toBeVisible();
  } finally {
    write.mockRestore();
  }
});

test("style overrides, wrapping and native hidden work in both layouts", () => {
  const root = render(
    <div style={{ width: 240 }}>
      <CodeBlock
        code={"x".repeat(100)}
        i18nCopyLabelAfter="¡Copiado!"
        i18nCopyLabelBefore="Copy code block"
        i18nCopyLabelError="Copy failed. Select and copy the code manually."
        language="c"
        paddingX="space0"
        variant="single-line"
        wrapLines
      />
      <CodeBlock
        code={"x".repeat(100)}
        i18nCopyLabelAfter="¡Copiado!"
        i18nCopyLabelBefore="Copy code block"
        i18nCopyLabelError="Copy failed. Select and copy the code manually."
        language="c"
      />
      <CodeBlock
        code="hidden"
        hidden
        i18nCopyLabelAfter="¡Copiado!"
        i18nCopyLabelBefore="Copy code block"
        i18nCopyLabelError="Copy failed. Select and copy the code manually."
        language="c"
        style={{ display: "flex" }}
      />
      <CodeBlockHeader display="block" hidden>
        hidden
      </CodeBlockHeader>
    </div>,
  );

  const [wrapped, plain] = root.querySelectorAll("pre");
  expect(wrapped!.scrollWidth).toBe(wrapped!.clientWidth);
  expect(plain!.scrollWidth).toBeGreaterThan(plain!.clientWidth);
  expect(computed(root.children[0]!, "padding")).toBe("20px 0px");
  expect(computed(root.children[2]!, "display")).toBe("none");
  expect(computed(root.children[3]!, "display")).toBe("none");
});

test("overflow controls browse independently and keyboard focus reveals the active language", async () => {
  const names = ["JavaScript", "Python", "Ruby", "C sharp", "Groovy"];

  const root = render(
    <CodeBlockWrapper data-target defaultSelectedKey="Groovy" style={{ width: 230 }}>
      <CodeBlockTabList aria-label="Language">
        {names.map((name) => (
          <CodeBlockTab id={name} key={name}>
            {name}
          </CodeBlockTab>
        ))}
      </CodeBlockTabList>
      {names.map((name) => (
        <CodeBlockTabPanel display="flex" id={name} key={name}>
          <CodeBlock
            code={name}
            i18nCopyLabelAfter="¡Copiado!"
            i18nCopyLabelBefore="Copy code block"
            i18nCopyLabelError="Copy failed. Select and copy the code manually."
            language="javascript"
          />
        </CodeBlockTabPanel>
      ))}
    </CodeBlockWrapper>,
  );

  const list = page.getByRole("tablist").element();
  const active = page.getByRole("tab", { selected: true });

  function visible() {
    const bounds = list.getBoundingClientRect();
    const tab = active.element().getBoundingClientRect();
    expect(tab.left).toBeGreaterThanOrEqual(bounds.left - 1);
    expect(tab.right).toBeLessThanOrEqual(bounds.right + 1);
  }

  await vi.waitFor(visible);
  expect(computed(list, "scroll-padding-inline-start")).not.toBe("auto");
  const offset = list.scrollLeft;
  root.querySelector<HTMLButtonElement>("button[aria-hidden]")!.click();
  await vi.waitFor(() => expect(list.scrollLeft).toBeLessThan(offset));
  await expect.element(page.getByRole("tabpanel")).toHaveAccessibleName("Groovy");
  await userEvent.keyboard("{Tab}{Home}{ArrowRight}");
  await expect.element(active).toHaveFocus();
  await expect.element(page.getByRole("tabpanel")).toHaveAccessibleName("Python");
  await vi.waitFor(visible);
  await userEvent.keyboard("{End}");
  await vi.waitFor(visible);
});

test("each part forwards consumer styles, attributes and interactions", async () => {
  const heading = createRef<HTMLHeadingElement>();
  const press = vi.fn();

  const wrapper = render(
    <CodeBlockWrapper borderRadius="borderRadius0" data-target>
      <CodeBlockHeader as="h2" paddingX="space0" ref={heading}>
        Requests
      </CodeBlockHeader>
      <CodeBlockTabList aria-label="Request" columnGap="space0">
        <CodeBlockTab id="get" onPress={press} paddingX="space0">
          GET
        </CodeBlockTab>
        <CodeBlockTab id="post" isDisabled>
          POST
        </CodeBlockTab>
      </CodeBlockTabList>
      <CodeBlockTabPanel id="get" paddingTop="space40">
        <CodeBlock
          aria-label="Fetch a message"
          className="request"
          code="curl"
          element="REQUEST"
          i18nCopyLabelAfter="¡Copiado!"
          i18nCopyLabelBefore="Copy code block"
          i18nCopyLabelError="Copy failed. Select and copy the code manually."
          language="shell"
          paddingBottom="space0"
          role="group"
          style={{ paddingTop: 3 }}
        />
      </CodeBlockTabPanel>
      <CodeBlockTabPanel id="post">POST</CodeBlockTabPanel>
    </CodeBlockWrapper>,
  );

  const tab = page.getByRole("tab", { name: "GET" });
  const block = page.getByRole("group", { name: "Fetch a message" });

  expect(computed(wrapper, "border-radius")).toBe("0px");
  expect(heading.current).toBe(page.getByRole("heading", { level: 2 }).element());
  expect(computed(heading.current!, "padding-left")).toBe("0px");
  expect(computed(page.getByRole("tablist").element(), "column-gap")).toBe("0px");
  expect(computed(tab.element(), "padding-left")).toBe("0px");
  expect(computed(page.getByRole("tabpanel").element(), "padding-top")).not.toBe("0px");
  await expect.element(block).toHaveClass("request");
  await expect.element(block).toHaveAttribute("data-element", "REQUEST");
  expect(computed(block.element(), "padding-bottom")).toBe("0px");
  expect(computed(block.element(), "padding-top")).toBe("3px");
  await tab.click();
  expect(press).toHaveBeenCalledOnce();
  await expect
    .element(page.getByRole("tab", { name: "POST" }))
    .toHaveAttribute("aria-disabled", "true");
});

test("copy and link actions require their translated labels", () => {
  expectTypeOf<
    Pick<CodeBlockProps, "i18nCopyLabelBefore" | "i18nCopyLabelAfter" | "i18nCopyLabelError">
  >().toEqualTypeOf<{
    i18nCopyLabelAfter: string;
    i18nCopyLabelBefore: string;
    i18nCopyLabelError: string;
  }>();
  expectTypeOf<
    Omit<CodeBlockProps, "i18nLinkLabel"> & { externalLink: string }
  >().not.toExtend<CodeBlockProps>();
});

test("a dynamic language tab selects and copies its translated sample", async () => {
  const items = [
    { code: 'puts "Hola"', id: "ruby", label: "Ruby" },
    { code: 'print("Hola")', id: "python", label: "Python" },
  ] as const;

  const language = createRef<HTMLDivElement>();
  const list = createRef<HTMLDivElement>();
  const panel = createRef<HTMLDivElement>();

  const wrapper = render(
    <CodeBlockWrapper data-target orientation="vertical">
      {({ orientation }) => (
        <>
          <CodeBlockHeader>Ejemplos</CodeBlockHeader>
          <CodeBlockTabList
            aria-label="Lenguaje"
            items={items}
            ref={list}
            render={(dom) => <div {...dom} data-axis={orientation} />}
          >
            {(item) => (
              <CodeBlockTab ref={item.id === "python" ? language : undefined}>
                {({ isSelected }) => (isSelected ? item.label + " ✓" : item.label)}
              </CodeBlockTab>
            )}
          </CodeBlockTabList>
          {items.map((item) => (
            <CodeBlockTabPanel
              id={item.id}
              key={item.id}
              ref={item.id === "python" ? panel : undefined}
            >
              {({ isInert }) =>
                !isInert && (
                  <CodeBlock
                    code={item.code}
                    i18nCopyLabelAfter="¡Copiado!"
                    i18nCopyLabelBefore="Copiar código"
                    i18nCopyLabelError="Selecciona el código"
                    language={item.id}
                  />
                )
              }
            </CodeBlockTabPanel>
          ))}
        </>
      )}
    </CodeBlockWrapper>,
  );

  await userEvent.keyboard("{Tab}{ArrowDown}");
  expect(list.current?.dataset.axis).toBe("vertical");
  expect(document.activeElement).toBe(language.current);
  expect(page.getByRole("tabpanel", { name: "Python ✓" }).element()).toBe(panel.current);
  const heading = page.getByRole("heading", { name: "Ejemplos" }).element();

  for (const width of [320, 960]) {
    wrapper.setAttribute("style", `width: ${width}px`);
    const bounds = wrapper.getBoundingClientRect();
    const header = heading.getBoundingClientRect();
    const languages = list.current!.getBoundingClientRect();
    const sample = panel.current!.getBoundingClientRect();
    expect(header.width).toBe(bounds.width);
    expect(header.bottom).toBe(languages.top);
    expect(sample.top).toBe(languages.top);
    expect(sample.left).toBeGreaterThanOrEqual(languages.right);
    expect(sample.width).toBeGreaterThan(width / 2);
    expect(sample.right).toBe(bounds.right);
  }

  const source = wrapper.querySelector("pre")!;
  window.getSelection()?.selectAllChildren(source);
  expect(window.getSelection()?.toString()).toBe(items[1].code);
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue();

  try {
    await page.getByRole("button", { name: "Copiar código" }).click();
    expect(write).toHaveBeenCalledWith(items[1].code);
    await expect.element(page.getByRole("tooltip")).toHaveTextContent("¡Copiado!");
    await expect.element(page.getByRole("button", { name: "¡Copiado!" })).toBeVisible();
  } finally {
    write.mockRestore();
  }
});
