import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Blockquote, BlockquoteContent, BlockquoteCitation } from "./index.ts";

const { fontSizes, fontWeights, lineHeights, spacings } = lightTheme;

test("only the passage is quoted and the source link receives keyboard focus", async () => {
  const rootRef = createRef<HTMLDivElement>();
  const passage = createRef<HTMLQuoteElement>();
  const credit = createRef<HTMLParagraphElement>();
  const onClick = vi.fn();

  const root = render(
    <Blockquote ref={rootRef} url="#source">
      <BlockquoteContent aria-label="Review" ref={passage}>
        Easy to use.
      </BlockquoteContent>
      <BlockquoteCitation author="Jo" onClick={onClick} ref={credit} source="Survey" />
    </Blockquote>,
  );

  const quote = root.querySelector("blockquote")!;
  const citation = root.querySelector("p")!;
  expect(rootRef.current).toBe(root);
  expect(passage.current).toBe(quote);
  expect(credit.current).toBe(citation);
  expect(quote.getAttribute("aria-label")).toBe("Review");
  expect(quote.textContent).toBe("Easy to use.");
  expect(quote.getAttribute("cite")).toBe("#source");
  expect(citation.textContent).toBe("— Jo, Survey");
  expect(citation.querySelector("cite a")?.getAttribute("href")).toBe("#source");
  expect(root.querySelectorAll('svg[aria-hidden="true"]')).toHaveLength(1);
  expect(computed(root, "display")).toBe("flex");
  expect(computed(root, "column-gap")).toBe(resolve("column-gap", spacings.space50));
  expect(computed(root, "margin-bottom")).toBe(resolve("margin-bottom", spacings.space70));
  expect(computed(quote, "margin")).toBe("0px");
  expect(computed(quote, "font-size")).toBe(resolve("font-size", fontSizes.fontSize30));
  expect(computed(quote, "line-height")).toBe(resolve("line-height", lineHeights.lineHeight30));
  expect(computed(citation, "margin-top")).toBe(resolve("margin-top", spacings.space30));
  expect(computed(citation, "margin-bottom")).toBe("0px");
  expect(computed(citation.querySelector("span")!, "font-weight")).toBe(
    fontWeights.fontWeightSemibold,
  );
  await userEvent.tab();
  await expect.element(page.getByRole("link", { name: "Survey" })).toHaveFocus();
  await userEvent.keyboard("{Enter}");
  expect(onClick).toHaveBeenCalledOnce();
});

test("a translated link label announces the external destination", async () => {
  const root = render(
    <Blockquote url="https://example.org/">
      <BlockquoteContent>Easy to use.</BlockquoteContent>
      <BlockquoteCitation author="Jo" i18nExternalLinkLabel="(new tab)" source="Survey" />
    </Blockquote>,
  );

  expect(root.querySelector("a")?.target).toBe("_blank");
  await expect.element(page.getByRole("link", { name: "Survey (new tab)" })).toBeVisible();
});

test.each([undefined, "Survey"])("credit without a URL and source %s", (source) => {
  const root = render(
    <Blockquote>
      <BlockquoteContent>Easy to use.</BlockquoteContent>
      <BlockquoteCitation author="Jo" source={source} />
    </Blockquote>,
  );

  expect(root.querySelector("blockquote[cite], a")).toBeNull();
  expect(root.querySelector("p")?.textContent).toBe(source ? "— Jo, Survey" : "— Jo");
  expect(root.querySelector("cite")?.textContent).toBe(source);
});

test("hidden overrides display on each part until revealed", () => {
  const root = render(
    <Blockquote display="grid" hidden>
      <BlockquoteContent display="block" hidden>
        Quote
      </BlockquoteContent>
      <BlockquoteCitation author="Jo" display="flex" hidden />
    </Blockquote>,
  );

  for (const part of [root, root.querySelector("blockquote")!, root.querySelector("p")!]) {
    expect(computed(part, "display")).toBe("none");
    part.setAttribute("hidden", "Until-Found");
    expect(computed(part, "display")).not.toBe("none");
    expect(computed(part, "content-visibility")).toBe("hidden");
    part.removeAttribute("hidden");
    expect(part.getBoundingClientRect().height).toBeGreaterThan(0);
  }
});

test("long words wrap beside the icon in RTL and each part accepts style overrides", async () => {
  const word = "a".repeat(120);

  const root = render(
    <Blockquote dir="rtl" marginBottom="space0" maxWidth="size30" url="#source">
      <BlockquoteContent _hover={{ fontStyle: "normal" }} className="passage" fontStyle="italic">
        {word}
      </BlockquoteContent>
      <BlockquoteCitation
        author="Jo"
        marginTop={{ base: "space0", md: "space50" }}
        source={word}
        style={{ letterSpacing: "1px" }}
      />
    </Blockquote>,
  );

  const quote = root.querySelector("blockquote.passage")!;
  const credit = root.querySelector("p")!;
  await page.viewport(375, 600);
  expect(root.scrollWidth).toBe(root.clientWidth);
  expect(root.querySelector("svg")!.getBoundingClientRect().left).toBeGreaterThan(
    quote.getBoundingClientRect().right,
  );
  expect(computed(root, "margin-bottom")).toBe("0px");
  expect(computed(credit, "letter-spacing")).toBe("1px");
  expect(computed(credit, "margin-top")).toBe("0px");
  await userEvent.unhover(quote);
  expect(computed(quote, "font-style")).toBe("italic");
  await userEvent.hover(quote);
  expect(computed(quote, "font-style")).toBe("normal");
  await page.viewport(1024, 600);
  expect(computed(credit, "margin-top")).toBe(resolve("margin-top", spacings.space50));
});

test.each(["#source", "/work"])("local credit %s has no external icon or label", async (url) => {
  const root = render(
    <Blockquote url={url}>
      <BlockquoteContent>Easy to use.</BlockquoteContent>
      <BlockquoteCitation author="Jo" i18nExternalLinkLabel="(new tab)" source="Survey" />
    </Blockquote>,
  );

  const link = root.querySelector("a")!;
  expect(link.getAttribute("href")).toBe(url);
  expect(link.hasAttribute("target")).toBe(false);
  expect(link.querySelector("svg")).toBeNull();
  await expect.element(page.getByRole("link", { exact: true, name: "Survey" })).toBeVisible();
});

test("external credit without a label keeps the indicator decorative", () => {
  const root = render(
    <Blockquote url="https://example.org/">
      <BlockquoteContent>Easy to use.</BlockquoteContent>
      <BlockquoteCitation author="Jo" source="Survey" />
    </Blockquote>,
  );

  expect(root.querySelector('a[target="_blank"] svg[aria-hidden="true"]')).not.toBeNull();
});
