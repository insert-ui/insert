import { createRef, useRef, useState } from "react";
import { expect, test, vi } from "vitest";
import { cdp, page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import {
  ChatAttachment,
  ChatAttachmentDescription,
  ChatAttachmentLink,
  ChatBookend,
  ChatBookendItem,
  ChatBubble,
  ChatEvent,
  ChatLog,
  ChatLogger,
  ChatMessage,
  ChatMessageMeta,
  ChatMessageMetaItem,
  ComposerAttachmentCard,
  useChatLogger,
} from "./index.ts";

for (const variant of ["inbound", "outbound"] as const) {
  test.each(["ltr", "rtl"])(variant + " file and message in %s", async (dir) => {
    const inbound = variant === "inbound";
    const name = "annual-report-".repeat(6) + "2026.pdf";
    const link = createRef<HTMLAnchorElement>();
    const clicked = vi.fn();

    const log = render(
      <ChatLog aria-label="Support" dir={dir} style={{ width: 310 }}>
        <ChatBookend>
          <ChatBookendItem>Today</ChatBookendItem>
        </ChatBookend>
        <ChatEvent>Agent joined</ChatEvent>
        <ChatMessage variant={variant}>
          <ChatBubble>First{"\n"}line</ChatBubble>
          <ChatBubble>
            <ChatAttachment attachmentIcon={<span aria-hidden="true">↓</span>}>
              <ChatAttachmentLink href="#file" onClick={clicked} ref={link}>
                {name}
              </ChatAttachmentLink>
              <ChatAttachmentDescription>9 MB</ChatAttachmentDescription>
            </ChatAttachment>
          </ChatBubble>
          <ChatMessageMeta aria-label="Sent at noon">
            <ChatMessageMetaItem>Noon</ChatMessageMetaItem>
          </ChatMessageMeta>
        </ChatMessage>
      </ChatLog>,
    );

    const list = page.getByRole("list").element();
    expect(list.children).toHaveLength(3);
    expect(list.querySelectorAll('[role="listitem"]')).toHaveLength(3);
    const message = list.lastElementChild!;
    const bubble = message.firstElementChild!;
    const { backgroundColors, textColors } = lightTheme;
    expect(computed(bubble, "background-color")).toBe(
      resolve(
        "background-color",
        inbound
          ? backgroundColors.colorBackgroundElevation
          : backgroundColors.colorBackgroundInverseStrongerElevation,
      ),
    );
    expect(computed(bubble, "white-space")).toBe("pre-wrap");
    const left = inbound === (dir === "ltr");
    const edge = left ? "left" : "right";
    expect(bubble.getBoundingClientRect()[edge]).toBeCloseTo(
      message.getBoundingClientRect()[edge],
      1,
    );
    expect(computed(message, left ? "margin-right" : "margin-left")).toBe(
      resolve("margin-right", lightTheme.spacings.space70),
    );
    expect(
      computed(page.getByRole("group", { name: "Sent at noon" }).element(), "text-align"),
    ).toBe(inbound ? "start" : "end");
    expect(log.scrollWidth).toBe(log.clientWidth);
    expect(page.getByRole("link", { name }).element()).toBe(link.current);
    expect(computed(link.current!, "color")).toBe(
      resolve("color", inbound ? textColors.colorTextLinkStrong : textColors.colorTextInverse),
    );
    const label = link.current!.firstElementChild!;
    expect(label.scrollWidth).toBeGreaterThan(label.clientWidth);
    expect(label.getAttribute("title")).toBe(name);
    await userEvent.tab();
    expect(document.activeElement).toBe(link.current);
    await userEvent.keyboard("{Enter}");
    expect(clicked).toHaveBeenCalledOnce();
  });
}

test("style overrides and native hidden apply to the public parts", () => {
  const log = render(
    <ChatLog padding="space0">
      <ChatMessage marginInlineStart="space0" variant="outbound">
        <ChatBubble
          backgroundColor="colorBackgroundBody"
          className="note"
          element="NOTE"
          paddingX="space10"
        >
          Visible
        </ChatBubble>
        <ChatBubble hidden>Hidden</ChatBubble>
        <ChatMessageMeta aria-label="Hidden" hidden>
          <ChatMessageMetaItem hidden>Read</ChatMessageMetaItem>
        </ChatMessageMeta>
      </ChatMessage>
      <ChatMessage hidden variant="inbound">
        Hidden
      </ChatMessage>
      <ComposerAttachmentCard hidden>Hidden</ComposerAttachmentCard>
    </ChatLog>,
  );

  expect(computed(log, "padding")).toBe("0px");
  const note = log.querySelector(".note")!;
  expect(note.getAttribute("data-paste-element")).toBe("NOTE");
  expect(computed(note.parentElement!, "margin-left")).toBe("0px");
  expect(computed(note, "padding-left")).toBe(resolve("padding-left", lightTheme.spacings.space10));
  expect(computed(note, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundBody),
  );

  for (const hidden of log.querySelectorAll("[hidden]")) {
    expect(computed(hidden, "display")).toBe("none");
  }
});

function Draft() {
  const [attached, setAttached] = useState(true);
  const field = useRef<HTMLTextAreaElement>(null);

  return (
    <div dir="rtl" style={{ padding: 30 }}>
      <ComposerAttachmentCard>Kept.pdf</ComposerAttachmentCard>
      {attached && (
        <ComposerAttachmentCard
          i18nDismissLabel="Remove invoice.pdf"
          onDismiss={() => {
            setAttached(false);
            field.current?.focus();
          }}
        >
          invoice.pdf
        </ComposerAttachmentCard>
      )}
      <textarea aria-label="Draft" ref={field} />
    </div>
  );
}

test("dismissal names the file and lets the app restore focus", async () => {
  const root = render(<Draft />);
  const button = page.getByRole("button", { name: "Remove invoice.pdf" }).element();
  expect(root.querySelectorAll("button")).toHaveLength(1);
  expect(button.getBoundingClientRect().left).toBeLessThan(
    root.children[1]!.getBoundingClientRect().left,
  );
  await userEvent.tab();
  expect(document.activeElement).toBe(button);
  await userEvent.keyboard("{Enter}");
  await expect.element(page.getByRole("textbox")).toHaveFocus();
  expect(root.textContent).toBe("Kept.pdf");
});

function Transcript() {
  const { chats, clear, pop, push } = useChatLogger({
    content: <ChatEvent>Joined</ChatEvent>,
    id: "start",
  });

  return (
    <div>
      <ChatLogger aria-label="Support" chats={chats} style={{ height: 150, overflow: "auto" }} />
      <button
        onClick={() =>
          push({
            content: (
              <ChatMessage variant="inbound">
                <ChatBubble>Reply {chats.length}</ChatBubble>
              </ChatMessage>
            ),
            variant: "inbound",
          })
        }
        type="button"
      >
        Receive
      </button>
      <button onClick={() => pop("start")} type="button">
        Remove event
      </button>
      <button onClick={() => pop()} type="button">
        Undo message
      </button>
      <button onClick={clear} type="button">
        Clear
      </button>
      <textarea aria-label="Draft" />
    </div>
  );
}

test("the same polite log announces additions and keeps scrollback and draft edits", async () => {
  const root = render(<Transcript />);
  const log = page.getByRole("log", { name: "Support" }).element();
  const receive = root.querySelector("button")!;
  const field = root.querySelector("textarea")!;
  expect(log.getAttribute("aria-live")).toBe("polite");

  for (let i = 0; i < 12; i++) {
    receive.click();
  }

  await expect.poll(() => log.querySelectorAll('[role="listitem"]').length).toBe(13);
  log.scrollTop = 55;
  await userEvent.click(field);
  await userEvent.keyboard("draft");
  field.setSelectionRange(1, 4);
  receive.click();
  await expect.poll(() => log.textContent).toContain("Reply 13");
  expect([field.selectionStart, field.selectionEnd]).toEqual([1, 4]);
  await cdp().send("Input.imeSetComposition", { selectionEnd: 2, selectionStart: 2, text: "日本" });
  receive.click();
  await expect.poll(() => log.textContent).toContain("Reply 14");
  expect(document.activeElement).toBe(field);
  expect(field.value).toBe("d日本t");
  await cdp().send("Input.insertText", { text: "日本語" });
  expect(field.value).toBe("d日本語t");
  await userEvent.keyboard("{Control>}z{/Control}");
  expect(field.value).toBe("draft");
  expect(log.scrollTop).toBe(55);
  expect(page.getByRole("log").element()).toBe(log);
  expect(log.textContent.match(/Reply 14/gu)).toHaveLength(1);
});

const click = (name: string) => page.getByRole("button", { name }).click();

test("remove by ID, remove last, clear and append to an empty log", async () => {
  render(<Transcript />);
  const log = page.getByRole("log").element();
  await click("Receive");
  await click("Receive");
  await click("Remove event");
  await expect.poll(() => log.textContent).toBe("Reply 1Reply 2");
  await click("Undo message");
  await expect.poll(() => log.textContent).toBe("Reply 1");
  await click("Clear");
  await expect.poll(() => log.textContent).toBe("");
  await click("Undo message");
  await click("Receive");
  await expect.poll(() => log.textContent).toBe("Reply 0");
});

test("reduced motion skips entry and exit animations", async () => {
  const session = cdp();
  await session.send("Emulation.setEmulatedMedia", {
    features: [{ name: "prefers-reduced-motion", value: "reduce" }],
  });

  try {
    render(<Transcript />);
    const log = page.getByRole("log").element();
    await page.getByRole("button", { name: "Receive" }).click();
    expect(log.textContent).toBe("JoinedReply 1");
    expect(log.getAnimations({ subtree: true })).toHaveLength(0);
    await page.getByRole("button", { name: "Clear" }).click();
    expect(log.textContent).toBe("");
  } finally {
    await session.send("Emulation.setEmulatedMedia", { features: [] });
  }
});

test("the default removal button calls onDismiss once", async () => {
  const dismiss = vi.fn();
  render(<ComposerAttachmentCard onDismiss={dismiss}>Plan.pdf</ComposerAttachmentCard>);
  await page.getByRole("button", { name: "Remove attachment" }).click();
  expect(dismiss).toHaveBeenCalledOnce();
});

test("theme styles can be overridden on each message and attachment part", () => {
  const log = render(
    <ChatLog>
      <ChatBookend textAlign="start">
        <ChatBookendItem fontWeight="fontWeightBold">Today</ChatBookendItem>
      </ChatBookend>
      <ChatEvent textAlign="end">Joined</ChatEvent>
      <ChatMessage variant="outbound">
        <ChatBubble>
          <ChatAttachment attachmentIcon="↓" columnGap="space40">
            <ChatAttachmentLink color="colorText" href="#file">
              File
            </ChatAttachmentLink>
            <ChatAttachmentDescription fontSize="fontSize30">12 KB</ChatAttachmentDescription>
          </ChatAttachment>
        </ChatBubble>
        <ChatMessageMeta aria-label="Read" justifyContent="center">
          <ChatMessageMetaItem color="colorText">Read</ChatMessageMetaItem>
        </ChatMessageMeta>
      </ChatMessage>
    </ChatLog>,
  );

  const { fontSizes, spacings, textColors } = lightTheme;
  expect(computed(log.querySelector('[role="listitem"]')!, "text-align")).toBe("start");
  expect(computed(page.getByText("Today").element(), "font-weight")).toBe("700");
  expect(computed(page.getByText("Joined").element(), "text-align")).toBe("end");
  expect(computed(page.getByRole("group").element(), "justify-content")).toBe("center");
  expect(computed(page.getByText("Read").element(), "color")).toBe(
    resolve("color", textColors.colorText),
  );
  expect(computed(page.getByRole("link").element(), "color")).toBe(
    resolve("color", textColors.colorText),
  );
  expect(computed(page.getByText("12 KB").element(), "font-size")).toBe(
    resolve("font-size", fontSizes.fontSize30),
  );
  expect(computed(log.querySelector('[data-paste-element="CHAT_ATTACHMENT"]')!, "column-gap")).toBe(
    resolve("column-gap", spacings.space40),
  );
});

test("a new outbound message cannot widen the page while it slides in", () => {
  const frame = render(
    <div style={{ width: 300 }}>
      <ChatLogger
        aria-label="Updates"
        chats={[
          {
            content: (
              <ChatMessage variant="outbound">
                <ChatBubble>Sent</ChatBubble>
              </ChatMessage>
            ),
            id: "reply",
            variant: "outbound",
          },
        ]}
      />
    </div>,
  );

  expect(frame.scrollWidth).toBe(frame.clientWidth);
});

function IdentifiedMessages() {
  const { chats, pop, push } = useChatLogger({ content: <ChatEvent>Initial</ChatEvent>, id: "" });

  return (
    <div>
      <ChatLogger aria-label="History" chats={chats} />
      <button
        onClick={() => push({ content: <ChatEvent>Pushed</ChatEvent>, id: "" })}
        type="button"
      >
        Add empty ID
      </button>
      <button onClick={() => push({ content: <ChatEvent>Later</ChatEvent> })} type="button">
        Add later
      </button>
      <button onClick={() => pop("")} type="button">
        Remove empty ID
      </button>
      <button onClick={() => pop()} type="button">
        Remove last
      </button>
    </div>
  );
}

test("an empty string identifies initial and pushed entries independently of the last entry", async () => {
  render(<IdentifiedMessages />);
  const log = page.getByRole("log").element();
  await click("Add later");
  await click("Remove empty ID");
  await expect.poll(() => log.textContent).toBe("Later");
  await click("Add empty ID");
  await click("Add later");
  await expect.poll(() => log.textContent).toBe("LaterPushedLater");
  await click("Remove empty ID");
  await expect.poll(() => log.textContent).toBe("LaterLater");
  await click("Remove last");
  await expect.poll(() => log.textContent).toBe("Later");
});
