import { AIChatLogger, AIChatEvent, useAIChatLogger } from "../ai-chat-log/index.ts";
import { ClearEditorPlugin } from "@lexical/react/LexicalClearEditorPlugin";
import { $getRoot, CLEAR_EDITOR_COMMAND, type LexicalEditor } from "lexical";
import { createRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { cdp, page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { ChatLogger, ChatEvent, useChatLogger } from "../chat-log/index.ts";
import {
  ChatComposer,
  ChatComposerContainer,
  ChatComposerAttachmentCard,
  ChatComposerAttachmentGroup,
  ChatComposerAttachmentLink,
  ChatComposerAttachmentDescription,
  ChatComposerActionGroup,
  ChatComposerActionRow,
} from "./index.ts";

const config = {
  namespace: "test",
  onError(error: Error) {
    throw error;
  },
};

const field = () => page.getByRole("textbox").element();

test("the editable region receives its name, help, events, selection and plugin commands", async () => {
  const editor = createRef<LexicalEditor>();
  const wrapper = createRef<HTMLDivElement>();
  const changed = vi.fn();
  const key = vi.fn();
  render(
    <div>
      <span id="label">Reply</span>
      <span id="help">Be kind</span>
      <ChatComposer
        aria-describedby="help"
        aria-labelledby="label"
        config={config}
        editorInstanceRef={editor}
        onChange={(state, instance, tags) =>
          changed(
            state.read(() => $getRoot().getTextContent()),
            instance,
            tags,
          )
        }
        onKeyDown={key}
        placeholder="Write here"
        ref={wrapper}
      >
        <ClearEditorPlugin />
      </ChatComposer>
    </div>,
  );
  await expect
    .element(page.getByRole("textbox", { name: "Reply" }))
    .toHaveAccessibleDescription("Be kind");
  const hint = page.getByText("Write here").element().getBoundingClientRect();
  const input = field().getBoundingClientRect();
  expect(hint.top).toBe(input.top);
  expect(hint.left).toBe(input.left);
  expect(hint.right).toBe(input.right);
  await userEvent.click(field());
  await userEvent.keyboard("draft");
  expect(key).toHaveBeenCalled();
  expect(changed).toHaveBeenLastCalledWith("draft", editor.current, expect.any(Set));
  await userEvent.keyboard("{Control>}ab{/Control}");
  expect(field().querySelector("strong")?.textContent).toBe("draft");
  await userEvent.keyboard("{Control>}z{/Control}");
  expect(field().querySelector("strong")).toBeNull();
  await userEvent.keyboard("{Control>}{Shift>}z{/Shift}{/Control}");
  expect(field().querySelector("strong")?.textContent).toBe("draft");
  editor.current?.dispatchCommand(CLEAR_EDITOR_COMMAND, undefined);
  await expect.poll(() => wrapper.current?.textContent).toBe("Write here");
});

test.each([true, false])("paste text and detect links when autoLink is %s", async (autoLink) => {
  render(<ChatComposer ariaLabel="Message" autoLink={autoLink} config={config} />);
  await userEvent.click(field());
  const text = "https://example.com test@example.com";
  const data = new DataTransfer();
  data.setData("text/plain", text);
  field().dispatchEvent(
    new ClipboardEvent("paste", { bubbles: true, cancelable: true, clipboardData: data }),
  );
  await expect.poll(() => field().textContent).toBe(text);
  expect(Array.from(field().querySelectorAll("a"), (link) => link.href)).toEqual(
    autoLink ? ["https://example.com/", "mailto:test@example.com"] : [],
  );
});

function AITranscript() {
  const { aiChats, push } = useAIChatLogger({
    content: <AIChatEvent>Start</AIChatEvent>,
    variant: "agent",
  });

  return (
    <div>
      <AIChatLogger
        aiChats={aiChats}
        aria-label="Support"
        style={{ height: 100, overflow: "auto" }}
      />
      <button
        onClick={() =>
          push({ content: <AIChatEvent>Reply {aiChats.length}</AIChatEvent>, variant: "bot" })
        }
        type="button"
      >
        Receive
      </button>
      <ChatComposer aria-label="Draft" config={config} initialValue="draft" />
    </div>
  );
}

function Transcript() {
  const { chats, push } = useChatLogger({ content: <ChatEvent>Start</ChatEvent> });

  return (
    <div>
      <ChatLogger aria-label="Support" chats={chats} style={{ height: 100, overflow: "auto" }} />
      <button
        onClick={() => push({ content: <ChatEvent>Reply {chats.length}</ChatEvent> })}
        type="button"
      >
        Receive
      </button>
      <ChatComposer aria-label="Draft" config={config} initialValue="draft" />
    </div>
  );
}

test.each([Transcript, AITranscript])(
  "%s preserves scrollback, selection, composition and undo",
  async (Conversation) => {
    const root = render(<Conversation />);
    const log = page.getByRole("log").element();
    const receive = root.querySelector("button")!;
    expect(log.getAttribute("aria-live")).toBe("polite");

    for (let i = 0; i < 10; i++) {
      receive.click();
    }

    await expect.poll(() => log.querySelectorAll('[role="listitem"]').length).toBe(11);
    log.scrollTop = 45;
    await userEvent.click(field());
    await userEvent.keyboard(
      "{Home}{ArrowRight}{Shift>}{ArrowRight}{ArrowRight}{ArrowRight}{/Shift}",
    );
    receive.click();
    await expect.poll(() => log.textContent).toContain("Reply 11");
    expect(window.getSelection()?.toString()).toBe("raf");
    await cdp().send("Input.imeSetComposition", {
      selectionEnd: 2,
      selectionStart: 2,
      text: "日本",
    });
    receive.click();
    await expect.poll(() => log.textContent).toContain("Reply 12");
    expect(field().textContent).toContain("d日本t");
    await cdp().send("Input.insertText", { text: "日本語" });
    await expect.poll(() => field().textContent).toBe("d日本語t");
    await userEvent.keyboard("{Control>}z{/Control}");
    expect(field().textContent).toBe("draft");
    expect(document.activeElement).toBe(field());
    expect(log.scrollTop).toBe(45);
    expect(page.getByRole("log").element()).toBe(log);
    expect(log.textContent.match(/Reply 12/gu)).toHaveLength(1);
  },
);

function Attachments({ dir }: { dir: string }) {
  const [disabled, setDisabled] = useState(true);
  const [show, setShow] = useState(true);

  return (
    <>
      <ChatComposerContainer dir={dir} variant="contained">
        <ChatComposer
          aria-label="Message"
          config={config}
          disabled={disabled}
          initialValue="Hello"
        />
        <ChatComposerActionGroup aria-label="Actions">
          <button disabled={disabled} type="button">
            Send
          </button>
        </ChatComposerActionGroup>
        <ChatComposerActionRow aria-label="More" hidden>
          Hidden
        </ChatComposerActionRow>
        <ChatComposerAttachmentGroup aria-label="Files" columns={[1, 2]}>
          {show && (
            <ChatComposerAttachmentCard
              attachmentIcon={<span>↓</span>}
              i18nDismissLabel="Remove file"
              onDismiss={() => setShow(false)}
            >
              <ChatComposerAttachmentLink href="#file">File.pdf</ChatComposerAttachmentLink>
              <ChatComposerAttachmentDescription>123 MB</ChatComposerAttachmentDescription>
            </ChatComposerAttachmentCard>
          )}
        </ChatComposerAttachmentGroup>
      </ChatComposerContainer>{" "}
      <button onClick={() => setDisabled(false)} type="button">
        Enable
      </button>
    </>
  );
}

test.each(["ltr", "rtl"])("disabled actions and keyboard dismissal in %s", async (dir) => {
  await page.viewport(700, 500);
  const root = render(<Attachments dir={dir} />);
  const remove = page.getByRole("button", { name: "Remove file" });
  await expect.element(remove).toBeDisabled();
  expect(field().getAttribute("contenteditable")).toBe("false");
  expect(computed(root, "box-shadow")).toBe(
    resolve("box-shadow", lightTheme.boxShadows.shadowElevation10),
  );
  expect(computed(root.querySelector("[hidden]")!, "display")).toBe("none");
  const files = page.getByRole("group", { name: "Files" }).element();
  expect(computed(files, "grid-template-columns").split(" ")).toHaveLength(2);
  expect(page.getByRole("link", { name: "File.pdf" }).element().textContent).toBe("File.pdf");
  const card = files.firstElementChild!.getBoundingClientRect();
  const button = remove.element().getBoundingClientRect();
  expect(
    Math.abs(button.x + button.width / 2 - (dir === "rtl" ? card.left : card.right)),
  ).toBeLessThan(2);
  await page.getByRole("button", { name: "Enable" }).click();
  await expect.element(remove).toBeEnabled();
  expect(field().getAttribute("contenteditable")).toBe("true");
  await userEvent.tab({ shift: true });
  await expect.element(remove).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  await expect.poll(() => files.childElementCount).toBe(0);
  await expect.poll(() => document.activeElement).toBe(field());
  expect(field().textContent).toBe("Hello");
});

test("default and contained styles accept responsive and inline overrides and respect hidden", async () => {
  const root = render(
    <ChatComposerContainer padding="space0">
      <ChatComposer
        aria-label="Reply"
        className="draft"
        config={config}
        element="DRAFT"
        fontSize={["fontSize20", "fontSize40"]}
        maxHeight="size10"
        paddingX="space0"
        style={{ lineHeight: "26px" }}
      />
      <ChatComposerActionGroup hidden>Actions</ChatComposerActionGroup>
      <ChatComposerActionRow padding="space0">Tools</ChatComposerActionRow>
      <ChatComposerAttachmentGroup>
        <ChatComposerAttachmentCard padding="space0">
          <ChatComposerAttachmentLink fontSize="fontSize40" href="#file">
            File
          </ChatComposerAttachmentLink>
          <ChatComposerAttachmentDescription color="colorText">
            Description
          </ChatComposerAttachmentDescription>
        </ChatComposerAttachmentCard>
        <ChatComposerAttachmentCard hidden>Hidden</ChatComposerAttachmentCard>
      </ChatComposerAttachmentGroup>
      <ChatComposerAttachmentGroup hidden />
      <ChatComposerContainer hidden />
    </ChatComposerContainer>,
  );

  expect(computed(root, "padding")).toBe("0px");
  expect(computed(root, "box-shadow")).toBe("none");
  const draft = root.querySelector(".draft")!;
  expect(draft.getAttribute("data-paste-element")).toBe("DRAFT");
  expect(computed(draft, "padding-left")).toBe("0px");
  expect(computed(field(), "line-height")).toBe("26px");

  for (const [width, size] of [
    [390, "fontSize20"],
    [720, "fontSize40"],
  ] as const) {
    await page.viewport(width, 600);
    expect(computed(field(), "font-size")).toBe(resolve("font-size", lightTheme.fontSizes[size]));
  }

  expect(computed(page.getByText("Tools").element(), "padding-top")).toBe("0px");
  const link = page.getByRole("link").element();
  expect(computed(link, "font-size")).toBe(resolve("font-size", lightTheme.fontSizes.fontSize40));
  expect(computed(page.getByText("Description").element(), "color")).toBe(
    resolve("color", lightTheme.textColors.colorText),
  );
  const card = root.querySelector('[data-paste-element="CHAT_COMPOSER_ATTACHMENT_CARD"]')!;
  expect(computed(card, "padding")).toBe("0px");
  expect(computed(card.parentElement!, "grid-template-columns").split(" ")).toHaveLength(2);

  for (const hidden of root.querySelectorAll("[hidden]")) {
    expect(computed(hidden, "display")).toBe("none");
  }
});

test("unmounting a disabled editor releases the container and editor ref", async () => {
  const editor = createRef<LexicalEditor>();

  function Toggle() {
    const [mounted, setMounted] = useState(true);

    return (
      <>
        <ChatComposerContainer>
          {mounted && (
            <ChatComposer aria-label="Reply" config={config} disabled editorInstanceRef={editor} />
          )}
          <ChatComposerAttachmentCard onDismiss={() => setMounted(true)}>
            File
          </ChatComposerAttachmentCard>
        </ChatComposerContainer>
        <button onClick={() => setMounted(false)} type="button">
          Close editor
        </button>
      </>
    );
  }

  const container = render(<Toggle />);
  expect(editor.current?.isEditable()).toBe(false);
  await page.getByRole("button", { name: "Close editor" }).click();
  await expect.element(page.getByRole("button", { name: "Remove attachment" })).toBeEnabled();
  expect(container.getAttribute("aria-disabled")).toBe("false");
  expect(editor.current).toBeNull();
});

for (const mode of ["standalone", "contained"]) {
  test(mode + " editor clears invalid styles and textbox semantics together", async () => {
    const root = createRef<HTMLDivElement>();

    function Example() {
      const [invalid, setInvalid] = useState(true);

      const editor = (
        <ChatComposer
          _invalid={{ backgroundColor: "colorBackgroundError" }}
          aria-invalid={invalid}
          aria-label="Draft"
          config={config}
          ref={root}
        />
      );

      return (
        <>
          {mode === "contained" ? <ChatComposerContainer>{editor}</ChatComposerContainer> : editor}
          <button onClick={() => setInvalid(false)} type="button">
            Clear error
          </button>
        </>
      );
    }

    render(<Example />);
    const background = () => computed(root.current!, "background-color");
    expect(field().getAttribute("aria-invalid")).toBe("true");
    expect(background()).toBe(
      resolve("background-color", lightTheme.backgroundColors.colorBackgroundError),
    );
    await page.getByRole("button", { name: "Clear error" }).click();
    expect(field().getAttribute("aria-invalid")).toBe("false");
    await expect.poll(background).toBe("rgba(0, 0, 0, 0)");
  });

  test.each(["default", "custom"])(
    mode + " editor applies %s disabled styles until enabled",
    async (appearance) => {
      const root = createRef<HTMLDivElement>();
      const custom = appearance === "custom";

      function Example() {
        const [disabled, setDisabled] = useState(true);

        const editor = (
          <ChatComposer
            _disabled={custom ? { backgroundColor: "colorBackgroundError" } : undefined}
            aria-label="Draft"
            config={config}
            disabled={disabled}
            ref={root}
          />
        );

        return (
          <>
            <button onClick={() => setDisabled(false)} type="button">
              Enable
            </button>
            {mode === "contained" ? (
              <ChatComposerContainer variant="contained">{editor}</ChatComposerContainer>
            ) : (
              editor
            )}
          </>
        );
      }

      render(<Example />);
      const token = custom ? "colorBackgroundError" : "colorBackground";
      const background = () => computed(root.current!, "background-color");
      expect(background()).toBe(resolve("background-color", lightTheme.backgroundColors[token]));
      expect(root.current?.getAttribute("aria-disabled")).toBe("true");
      await userEvent.tab();
      await userEvent.keyboard("{Enter}");
      await expect.poll(background).toBe("rgba(0, 0, 0, 0)");
      expect(root.current?.getAttribute("aria-disabled")).toBe("false");
      await userEvent.tab();
      await userEvent.keyboard("Hello");
      expect(field().textContent).toBe("Hello");
    },
  );
}

test("undefined editor state uses the draft but null leaves the root empty", async () => {
  const editor = createRef<LexicalEditor>();
  render(
    <div>
      <ChatComposer
        aria-label="Draft"
        config={{ ...config, editorState: undefined }}
        initialValue="Draft"
      />
      <ChatComposer
        aria-label="Empty"
        config={{ ...config, editorState: null }}
        editorInstanceRef={editor}
        initialValue="Draft"
      />
    </div>,
  );
  await expect.element(page.getByRole("textbox", { name: "Draft" })).toHaveTextContent("Draft");
  expect(editor.current?.getEditorState().read(() => $getRoot().getChildrenSize())).toBe(0);
});
