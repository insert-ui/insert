import { expect, test } from "bun:test";
import { renderToString } from "react-dom/server";

test("Insert loads and renders initials and portraits without Intl.Segmenter", async () => {
  const segmenter = Intl.Segmenter;

  try {
    Object.defineProperty(Intl, "Segmenter", { value: undefined });
    const { Avatar } = await import("../../index.ts");
    const initials = renderToString(<Avatar name="👩🏽‍💻 Support" />);
    expect(initials).toContain(">👩S<");
    const portrait = renderToString(<Avatar name="Alice" src="/alice.jpg" />);
    expect(portrait).toContain('alt="Alice"');
    expect(portrait).toContain('src="/alice.jpg"');
  } finally {
    Object.defineProperty(Intl, "Segmenter", { value: segmenter });
  }
});
