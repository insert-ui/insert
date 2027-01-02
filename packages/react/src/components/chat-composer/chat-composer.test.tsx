import { expect, test } from "bun:test";
import { renderToString } from "react-dom/server";
import { ChatComposer, ChatComposerAttachmentCard, ChatComposerContainer } from "./index.ts";

const config = {
  namespace: "test",
  onError(error: Error) {
    throw error;
  },
};

for (const [name, props, disabled] of [
  ["disabled", { config, disabled: true }, true],
  ["read-only", { config: { ...config, editable: false } }, true],
  ["editable", { config }, false],
] as const) {
  test("server renders container and removal state for " + name + " drafts", () => {
    const html = renderToString(
      <ChatComposerContainer>
        <ChatComposer aria-label="Draft" {...props} />
        <ChatComposerAttachmentCard onDismiss={() => {}}>File</ChatComposerAttachmentCard>
      </ChatComposerContainer>,
    );

    expect(html.split(">")[0]).toContain('aria-disabled="' + String(disabled) + '"');
    expect(html).toMatch(/<button /u);
    expect(/<button [^>]* disabled=/u.test(html)).toBe(disabled);
  });
}
