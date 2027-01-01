import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme, darkTheme } from "../../tokens/index.ts";
import {
  DescriptionList,
  DescriptionListSet,
  DescriptionListTerm,
  DescriptionListDetails,
} from "./index.ts";

const { spacings } = lightTheme;

function margins(parts: NodeListOf<Element>) {
  return Array.from(parts, (part) => computed(part, "margin-bottom"));
}

test("a narrow list keeps aliases and multiple values in their own groups", () => {
  const list = render(
    <DescriptionList maxWidth="size20">
      <DescriptionListSet>
        <DescriptionListTerm>Service</DescriptionListTerm>
        <DescriptionListTerm>Default service</DescriptionListTerm>
        <DescriptionListDetails>ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx1</DescriptionListDetails>
      </DescriptionListSet>
      <DescriptionListSet>
        <DescriptionListTerm>Owners</DescriptionListTerm>
        <DescriptionListDetails>Anne</DescriptionListDetails>
        <DescriptionListDetails>Blake</DescriptionListDetails>
      </DescriptionListSet>
    </DescriptionList>,
  );

  expect(list.tagName).toBe("DL");
  const value = list.querySelector("dd")!;
  expect(value.clientHeight).toBeGreaterThan(Number.parseFloat(computed(value, "line-height")));
  expect(list.scrollWidth).toBeLessThanOrEqual(list.clientWidth);
  expect(computed(list, "margin-top")).toBe("0px");
  expect(computed(list, "margin-bottom")).toBe("0px");
  const groups = list.querySelectorAll(":scope > div");
  expect(
    Array.from(groups, (group) =>
      Array.from(group.children, (child) => [child.tagName, child.textContent]),
    ),
  ).toEqual([
    [
      ["DT", "Service"],
      ["DT", "Default service"],
      ["DD", "ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx1"],
    ],
    [
      ["DT", "Owners"],
      ["DD", "Anne"],
      ["DD", "Blake"],
    ],
  ]);
  const [first, second] = [groups.item(0), groups.item(1)];
  expect(computed(first, "margin-bottom")).toBe(resolve("margin-bottom", spacings.space60));
  expect(computed(second, "margin-bottom")).toBe("0px");
  expect(margins(list.querySelectorAll("dt, dd"))).toEqual(
    (["space10", "space20", "space0", "space20", "space10", "space0"] as const).map((key) =>
      resolve("margin-bottom", spacings[key]),
    ),
  );
});

test.each([
  { name: "light", theme: lightTheme },
  { name: "dark", theme: darkTheme },
])("ungrouped term and definition in $name", ({ name, theme }) => {
  const list = render(
    <DescriptionList data-panda-theme={name}>
      <DescriptionListTerm>Account</DescriptionListTerm>
      <DescriptionListDetails>Personal</DescriptionListDetails>
    </DescriptionList>,
  );

  const term = list.children.item(0)!;
  const detail = list.children.item(1)!;
  expect(term.tagName).toBe("DT");
  expect(detail.tagName).toBe("DD");

  for (const part of [term, detail]) {
    expect(computed(part, "margin")).toBe("0px");
    expect(computed(part, "color")).toBe(resolve("color", theme.textColors.colorText));
    expect(computed(part, "font-size")).toBe(resolve("font-size", theme.fontSizes.fontSize30));
    expect(computed(part, "line-height")).toBe(
      resolve("line-height", theme.lineHeights.lineHeight30),
    );
  }

  expect(computed(term, "font-weight")).toBe(theme.fontWeights.fontWeightSemibold);
  expect(computed(detail, "font-weight")).toBe(theme.fontWeights.fontWeightNormal);
  expect(computed(detail, "overflow-wrap")).toBe("break-word");
});

test("parts forward native props and allow spacing and typography overrides", () => {
  const list = createRef<HTMLDListElement>();
  const set = createRef<HTMLDivElement>();
  const term = createRef<HTMLElement>();
  const detail = createRef<HTMLElement>();
  const onClick = vi.fn();

  const root = render(
    <DescriptionList aria-label="Contacts" marginTop="space40" ref={list}>
      <DescriptionListSet className="contact" marginBottom="space40" ref={set}>
        <DescriptionListTerm fontWeight="fontWeightNormal" marginBottom="space40" ref={term}>
          Phone
        </DescriptionListTerm>
        <DescriptionListDetails
          marginBottom="space40"
          onClick={onClick}
          ref={detail}
          style={{ fontWeight: 700 }}
        >
          Office
        </DescriptionListDetails>
        <DescriptionListDetails>Mobile</DescriptionListDetails>
      </DescriptionListSet>
      <DescriptionListSet>
        <DescriptionListTerm>Email</DescriptionListTerm>
        <DescriptionListDetails />
      </DescriptionListSet>
    </DescriptionList>,
  );

  expect(list.current).toBe(root);
  expect(root.getAttribute("aria-label")).toBe("Contacts");
  expect(set.current).toBe(root.querySelector("div.contact"));
  expect(term.current).toBe(root.querySelector("dt"));
  expect(detail.current).toBe(root.querySelector("dd"));
  detail.current!.click();
  expect(onClick).toHaveBeenCalledOnce();
  expect(computed(detail.current!, "font-weight")).toBe("700");
  expect(computed(term.current!, "font-weight")).toBe(lightTheme.fontWeights.fontWeightNormal);
  const gap = resolve("margin-bottom", spacings.space40);
  expect(computed(root, "margin-top")).toBe(gap);

  for (const part of [set, term, detail]) {
    expect(computed(part.current!, "margin-bottom")).toBe(gap);
  }

  expect(root.querySelector("div:last-child > dd:empty")).not.toBeNull();
});

test("hidden parts stay hidden with a display override", () => {
  const list = render(
    <DescriptionList display="grid" hidden>
      <DescriptionListSet display="grid" hidden>
        <DescriptionListTerm display="block" hidden>
          Name
        </DescriptionListTerm>
        <DescriptionListDetails display="block" hidden>
          Ramon
        </DescriptionListDetails>
      </DescriptionListSet>
    </DescriptionList>,
  );

  for (const part of [list, ...list.querySelectorAll("*")]) {
    expect(computed(part, "display")).toBe("none");
    part.setAttribute("hidden", "Until-Found");
    expect(computed(part, "display")).not.toBe("none");
    expect(computed(part, "content-visibility")).toBe("hidden");
    part.removeAttribute("hidden");
    expect(computed(part, "display")).not.toBe("none");
  }
});

test("spacing follows terms, details and sets that participate in layout", () => {
  const list = render(
    <DescriptionList>
      <DescriptionListSet>
        <DescriptionListTerm>Service</DescriptionListTerm>
        <DescriptionListTerm hidden>Alias</DescriptionListTerm>
        <DescriptionListTerm>Default service</DescriptionListTerm>
        <DescriptionListTerm hidden>Internal name</DescriptionListTerm>
        <DescriptionListDetails>Anne</DescriptionListDetails>
        <DescriptionListDetails hidden>Roy</DescriptionListDetails>
        <DescriptionListDetails>Blake</DescriptionListDetails>
        <DescriptionListDetails hidden>Sam</DescriptionListDetails>
      </DescriptionListSet>
      <DescriptionListSet hidden>
        <DescriptionListTerm>Email</DescriptionListTerm>
        <DescriptionListDetails />
      </DescriptionListSet>
      <DescriptionListSet>
        <DescriptionListTerm>Plan</DescriptionListTerm>
        <DescriptionListDetails>Free</DescriptionListDetails>
      </DescriptionListSet>
      <DescriptionListSet hidden>
        <DescriptionListTerm>Phone</DescriptionListTerm>
        <DescriptionListDetails />
      </DescriptionListSet>
    </DescriptionList>,
  );

  const sets = list.querySelectorAll(":scope > div:not([hidden])");
  const terms = sets.item(0).querySelectorAll("dt:not([hidden])");
  const details = sets.item(0).querySelectorAll("dd:not([hidden])");
  const setGap = resolve("margin-bottom", spacings.space60);
  const termGap = resolve("margin-bottom", spacings.space20);
  const repeatGap = resolve("margin-bottom", spacings.space10);

  expect(margins(sets)).toEqual([setGap, "0px"]);
  expect(margins(terms)).toEqual([repeatGap, termGap]);
  expect(margins(details)).toEqual([repeatGap, "0px"]);

  for (const entry of list.querySelectorAll("[hidden]")) {
    entry.setAttribute("hidden", "Until-Found");
  }

  expect(margins(sets)).toEqual([setGap, setGap]);
  expect(margins(terms)).toEqual([repeatGap, repeatGap]);
  expect(margins(details)).toEqual([repeatGap, repeatGap]);
});
