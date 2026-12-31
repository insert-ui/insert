import IconPlus from "@tabler/icons-react/icons/IconPlus";
import { createRef, type MouseEvent, useState } from "react";
import { describe, expect, test, vi } from "vitest";
import { cdp, page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { Box } from "../box/index.ts";
import { Icon } from "../icon/index.ts";
import { Button } from "./index.ts";

const { backgroundColors, boxShadows, fontSizes, lineHeights, radii, spacings, textColors } =
  lightTheme;

interface Look {
  background?: keyof typeof backgroundColors;
  color: keyof typeof textColors;
  shadow?: keyof typeof boxShadows;
  underline?: boolean;
}

function expected({ background, color, shadow, underline = false }: Look) {
  return {
    background: background
      ? resolve("background-color", backgroundColors[background])
      : "rgba(0, 0, 0, 0)",
    color: resolve("color", textColors[color]),
    shadow: shadow ? resolve("box-shadow", boxShadows[shadow]) : "none",
    underline,
  };
}

async function getLook(element: Element) {
  await Promise.all(element.getAnimations().map(({ finished }) => finished));

  return {
    background: computed(element, "background-color"),
    color: computed(element, "color"),
    shadow: computed(element, "box-shadow"),
    underline: computed(element, "text-decoration-line") === "underline",
  };
}

function PlusIcon() {
  return <svg aria-hidden height="20" width="20" />;
}

PlusIcon.displayName = "PlusIcon";

const sharedStates = {
  active: {
    background: "colorBackgroundPrimaryWeakest",
    color: "colorTextPrimaryStrong",
    shadow: "shadowBorderPrimaryStrong",
  },
  hover: {
    background: "colorBackgroundWeakest",
    color: "colorTextPrimary",
    shadow: "shadowBorderPrimary",
  },
} as const;

const weaker = {
  background: "colorBackgroundBody",
  color: "colorTextWeaker",
  shadow: "shadowBorderWeaker",
} as const;

const inverseWeakest = {
  background: "colorBackgroundInverseStrong",
  color: "colorTextInverseWeakest",
  shadow: "shadowBorderInverseWeakest",
} as const;

const primaryButton = {
  variant: "primary",
  ...sharedStates,
  disabled: {
    background: "colorBackgroundStrong",
    color: "colorTextWeakest",
    shadow: "shadowBorderWeaker",
  },
  focusShadow: "shadowFocus",
  loading: { ...weaker, color: "colorTextIcon" },
  rest: {
    background: "colorBackgroundPrimary",
    color: "colorTextInverse",
    shadow: "shadowBorderPrimary",
  },
} as const;

const secondaryButton = {
  variant: "secondary",
  ...sharedStates,
  disabled: weaker,
  focusShadow: "shadowFocusShadowBorder",
  loading: { ...weaker, color: "colorTextIcon" },
  rest: { background: "colorBackgroundWeakest", color: "colorText", shadow: "shadowBorderWeak" },
} as const;

const variants = [
  {
    active: {
      background: "colorBackgroundDestructiveWeakest",
      color: "colorTextDestructive",
      shadow: "shadowBorderDestructive",
    },
    disabled: {
      background: "colorBackgroundStrong",
      color: "colorTextWeakest",
      shadow: "shadowBorderWeaker",
    },
    focusShadow: "shadowFocus",
    hover: {
      background: "colorBackgroundBody",
      color: "colorTextDestructive",
      shadow: "shadowBorderDestructive",
    },
    loading: { ...weaker, color: "colorTextIcon" },
    rest: {
      background: "colorBackgroundDestructive",
      color: "colorTextInverse",
      shadow: "shadowBorderDestructive",
    },
    variant: "destructive",
  },
  {
    active: { color: "colorTextDestructiveStrongest" },
    disabled: { color: "colorTextWeaker" },
    focusShadow: "shadowFocus",
    hover: { color: "colorTextDestructiveStrongest" },
    loading: { color: "colorTextIcon" },
    rest: { color: "colorTextDestructive" },
    variant: "destructive_icon",
  },
  {
    active: { color: "colorTextLinkDestructiveStrongest", underline: true },
    disabled: { color: "colorTextWeaker" },
    focusShadow: "shadowFocus",
    hover: { color: "colorTextLinkDestructiveStrongest", underline: true },
    loading: { color: "colorTextIcon" },
    rest: { color: "colorTextLinkDestructive" },
    variant: "destructive_link",
  },
  {
    active: {
      background: "colorBackgroundDestructiveWeakest",
      color: "colorTextDestructive",
      shadow: "shadowBorderDestructive",
    },
    disabled: weaker,
    focusShadow: "shadowFocusShadowBorder",
    hover: {
      background: "colorBackgroundWeakest",
      color: "colorTextDestructive",
      shadow: "shadowBorderDestructive",
    },
    loading: { ...weaker, color: "colorTextIcon" },
    rest: {
      background: "colorBackgroundWeakest",
      color: "colorTextDestructive",
      shadow: "shadowBorderWeak",
    },
    variant: "destructive_secondary",
  },
  {
    active: {
      background: "colorBackgroundInverseStrong",
      color: "colorTextInverse",
      shadow: "shadowBorderInverseStrongest",
    },
    disabled: inverseWeakest,
    focusShadow: "shadowFocusInverse",
    hover: {
      background: "colorBackgroundInverseStrong",
      color: "colorTextInverse",
      shadow: "shadowBorderInverseStronger",
    },
    loading: { ...inverseWeakest, color: "colorTextInverseWeak" },
    rest: {
      background: "colorBackgroundInverse",
      color: "colorTextInverse",
      shadow: "shadowBorderInverseWeaker",
    },
    variant: "inverse",
  },
  {
    active: { color: "colorTextInverseWeaker", underline: true },
    disabled: { color: "colorTextInverseWeakest" },
    focusShadow: "shadowFocusInverse",
    hover: { color: "colorTextInverseWeaker", underline: true },
    loading: { color: "colorTextInverseWeaker" },
    rest: { color: "colorTextInverse" },
    variant: "inverse_link",
  },
  {
    active: { color: "colorTextPrimaryStrongest", underline: true },
    disabled: { color: "colorTextWeaker" },
    focusShadow: "shadowFocus",
    hover: { color: "colorTextPrimaryStrongest", underline: true },
    loading: { color: "colorTextIcon" },
    rest: { color: "colorTextPrimary" },
    variant: "link",
  },
  primaryButton,
  {
    active: { color: "colorTextPrimaryStrongest" },
    disabled: { color: "colorTextWeaker" },
    focusShadow: "shadowFocus",
    hover: { color: "colorTextPrimaryStrongest" },
    loading: { color: "colorTextIcon" },
    rest: { color: "colorTextPrimary" },
    variant: "primary_icon",
  },
  secondaryButton,
  {
    active: { color: "colorTextPrimaryStrongest" },
    disabled: { color: "colorTextWeaker" },
    focusShadow: "shadowFocus",
    hover: { color: "colorTextPrimaryStrongest" },
    loading: { color: "colorTextIcon" },
    rest: { color: "colorTextIcon" },
    variant: "secondary_icon",
  },
] as const;

describe.each(variants)("$variant", (example) => {
  const { active, disabled, focusShadow, hover, loading, rest, variant } = example;

  test("changes on hover, then focus, then press", async () => {
    const button = render(<Button variant={variant}>Save</Button>);

    await userEvent.unhover(button);
    expect(await getLook(button)).toEqual(expected(rest));

    await userEvent.hover(button);
    expect(await getLook(button)).toEqual(expected(hover));

    await userEvent.tab();
    expect(await getLook(button)).toEqual(
      expected({ ...hover, shadow: focusShadow, underline: false }),
    );

    await userEvent.keyboard("[Space>]");
    expect(await getLook(button)).toEqual(expected(active));

    await userEvent.keyboard("[/Space]");
  });

  test.each([
    { cursor: "not-allowed", look: disabled, props: { disabled: true } },
    { cursor: "wait", look: loading, props: { loading: true } },
  ])("does not change on hover when the cursor is $cursor", async ({ cursor, look, props }) => {
    const button = render(
      <Button variant={variant} {...props}>
        Save
      </Button>,
    );

    expect(await getLook(button)).toEqual(expected(look));

    await userEvent.hover(button, { force: true });

    expect(await getLook(button)).toEqual(expected(look));
    expect(computed(button, "cursor")).toBe(cursor);
  });
});

test("the reset variant takes its text style from the page", async () => {
  const button = render(
    <Box color="colorTextError" fontSize="fontSize60" fontWeight="fontWeightNormal">
      <Button data-target variant="reset">
        Save
      </Button>
    </Box>,
  );

  expect(await getLook(button)).toEqual(expected({ color: "colorTextError" }));
  expect(computed(button, "font-size")).toBe(resolve("font-size", fontSizes.fontSize60));
  expect(computed(button, "font-weight")).toBe("400");
});

test.each([
  ["default", "space30", "space40", "borderRadius30"],
  ["small", "space20", "space30", "borderRadius30"],
  ["rounded_small", "space20", "space30", "borderRadiusPill"],
  ["icon", "space30", "space30", "borderRadius30"],
  ["icon_small", "space20", "space20", "borderRadius30"],
  ["circle", "space30", "space30", "borderRadiusCircle"],
  ["circle_small", "space20", "space20", "borderRadiusCircle"],
  ["reset", "space0", "space0", "borderRadius20"],
] as const)("size %s sets the padding and radius", (size, blockPadding, inlinePadding, radius) => {
  const target = render(
    <div data-target>
      <Button size={size} variant="destructive">
        Save
      </Button>
      <Button size={size} variant="link">
        Save
      </Button>
    </div>,
  );

  const [button, link] = target.children;

  for (const element of [button!, link!]) {
    expect(computed(element, "padding-top")).toBe(resolve("padding-top", spacings[blockPadding]));
    expect(computed(element, "padding-left")).toBe(
      resolve("padding-left", spacings[inlinePadding]),
    );
  }

  expect(computed(button!, "border-radius")).toBe(resolve("border-radius", radii[radius]));
  expect(computed(link!, "border-radius")).toBe(resolve("border-radius", radii.borderRadius20));
});

test.each(["default", "small", "rounded_small"] as const)("size %s sets the text size", (size) => {
  const button = render(<Button size={size}>Save</Button>);

  expect(computed(button, "font-size")).toBe(resolve("font-size", fontSizes.fontSize30));
  expect(computed(button, "line-height")).toBe(resolve("line-height", lineHeights.lineHeight20));
});

test("the size follows the variant and content until the app sets it", () => {
  const target = render(
    <div data-target>
      <Button>Save</Button>
      <Button aria-label="Add">
        <Icon decorative icon={IconPlus} />
      </Button>
      <Button>
        <PlusIcon /> Add
      </Button>
      <Button variant="link">Save</Button>
      <Button variant="destructive_link">Delete</Button>
      <Button variant="inverse_link">Save</Button>
      <Button size="small" variant="link">
        Save
      </Button>
      <Button>
        <>
          Save <PlusIcon />
        </>
      </Button>
    </div>,
  );

  expect([...target.children].map((button) => computed(button, "padding-left"))).toEqual(
    (
      [
        "space40",
        "space30",
        "space40",
        "space0",
        "space0",
        "space40",
        "space30",
        "space40",
      ] as const
    ).map((token) => resolve("padding-left", spacings[token])),
  );
});

test("fullWidth fills the container", () => {
  const button = render(
    <div style={{ width: 400 }}>
      <Button data-target fullWidth>
        Save
      </Button>
    </div>,
  );

  expect(computed(button, "width")).toBe("400px");
});

test("style props replace Button's styles only for the same property and state", async () => {
  const button = render(
    <Button
      _hover={{ color: "colorTextError" }}
      className="save"
      paddingX="space100"
      style={{ borderRadius: 1 }}
    >
      Save
    </Button>,
  );

  await userEvent.unhover(button);

  expect(await getLook(button)).toEqual(expected(primaryButton.rest));
  expect(computed(button, "padding-left")).toBe(resolve("padding-left", spacings.space100));
  expect(computed(button, "padding-top")).toBe(resolve("padding-top", spacings.space30));
  expect(computed(button, "border-radius")).toBe("1px");
  expect(button.classList).toContain("save");

  await userEvent.hover(button);

  expect(await getLook(button)).toEqual(
    expected({ ...primaryButton.hover, color: "colorTextError" }),
  );
});

test("a link takes the same styles and style props as a button", async () => {
  const link = render(
    <Button
      _hover={{ color: "colorTextError" }}
      as="a"
      href="#details"
      paddingX="space100"
      variant="secondary"
    >
      Details
    </Button>,
  );

  await userEvent.unhover(link);

  expect(await getLook(link)).toEqual(expected(secondaryButton.rest));
  expect(computed(link, "padding-left")).toBe(resolve("padding-left", spacings.space100));

  await userEvent.hover(link);

  expect(await getLook(link)).toEqual(
    expected({ ...secondaryButton.hover, color: "colorTextError" }),
  );
});

test("a tap leaves no hover styles, although the browser keeps :hover on", async () => {
  const button = render(<Button>Save</Button>);

  await userEvent.unhover(button);

  // resolve() changes the page, and Chromium then clears a tap's :hover. Call it before the tap.
  const focused = expected({ ...primaryButton.rest, shadow: "shadowFocus" });
  const { height, left, top, width } = button.getBoundingClientRect();
  const touchPoints = [{ x: left + width / 2, y: top + height / 2 }];

  await cdp().send("Input.dispatchTouchEvent", { touchPoints, type: "touchStart" });
  await cdp().send("Input.dispatchTouchEvent", { touchPoints: [], type: "touchEnd" });

  await expect.poll(() => getLook(button)).toEqual(focused);
  expect(button.matches(":hover")).toBe(true);
});

test("loading keeps focus, the label and the layout and blocks repeat activation", async () => {
  const save = vi.fn<() => void>();

  function SaveButton() {
    const [loading, setLoading] = useState(false);

    function submit() {
      save();
      setLoading(true);
    }

    return (
      <Button loading={loading} onPress={submit} variant="secondary">
        Save changes
      </Button>
    );
  }

  const button = render(<SaveButton />);
  const { height, width } = button.getBoundingClientRect();

  expect(button.getAttribute("aria-busy")).toBe("false");
  await userEvent.tab();
  await userEvent.keyboard("{Enter}");

  expect(document.activeElement).toBe(button);
  expect(button.getAttribute("aria-busy")).toBe("true");
  expect(button.getBoundingClientRect()).toMatchObject({ height, width });
  expect(button.querySelector("svg")?.getAttribute("aria-hidden")).toBe("true");
  expect(computed(button.querySelector("svg g > g")!, "opacity")).toBe("1");
  await expect.element(page.elementLocator(button)).toHaveAccessibleName("Save changes");
  expect((await getLook(button)).shadow).toBe(resolve("box-shadow", boxShadows.shadowFocus));

  await userEvent.keyboard("[Space]");
  await userEvent.click(button, { force: true });
  expect(save).toHaveBeenCalledOnce();
});

test("a loading spinner uses the inherited reset color or the app's override", () => {
  const target = render(
    <Box color="colorTextError" data-target>
      <Button loading variant="reset">
        Save
      </Button>
      <Button color="colorTextError" loading>
        Send
      </Button>
    </Box>,
  );

  const spinners = target.querySelectorAll("svg");

  expect(spinners).toHaveLength(2);

  for (const spinner of spinners) {
    expect(computed(spinner, "color")).toBe(resolve("color", textColors.colorTextError));
  }
});

test("disabled wins over loading", () => {
  const button = render(
    <Button disabled loading>
      Save
    </Button>,
  );

  expect(button.matches(":disabled")).toBe(true);
  expect(button.getAttribute("aria-busy")).toBe("false");
  expect(button.querySelector("svg")).toBeNull();
});

test.each(["button", "submit", "reset"] as const)(
  "a mouse click, Enter and Space each run the handlers of a %s button once",
  async (type) => {
    const onClick = vi.fn<(event: MouseEvent) => void>((event) => event.preventDefault());
    const onPress = vi.fn<() => void>();

    const button = render(
      <form>
        <Button data-target onClick={onClick} onPress={onPress} type={type}>
          Save
        </Button>
      </form>,
    );

    await userEvent.click(button);
    expect([onClick.mock.calls.length, onPress.mock.calls.length]).toEqual([1, 1]);

    await userEvent.keyboard("{Enter}");
    expect([onClick.mock.calls.length, onPress.mock.calls.length]).toEqual([2, 2]);

    await userEvent.keyboard("[Space]");
    expect([onClick.mock.calls.length, onPress.mock.calls.length]).toEqual([3, 3]);
  },
);

function renderForm(submit: React.JSX.Element) {
  const onSubmit = vi.fn<(intent: FormDataEntryValue | null) => void>();

  const form = render(
    <form
      onSubmit={(event) => {
        event.preventDefault();

        const { submitter } = event.nativeEvent;

        onSubmit(new FormData(event.currentTarget, submitter).get("intent"));
      }}
    >
      <input aria-label="Name" defaultValue="Ada" name="name" />
      {submit}
    </form>,
  );

  return { button: form.querySelector("button")!, input: form.querySelector("input")!, onSubmit };
}

test("a submit button sends its own value, by mouse, keyboard and Enter in a field", async () => {
  const { button, input, onSubmit } = renderForm(
    <Button name="intent" type="submit" value="save">
      Save
    </Button>,
  );

  await userEvent.click(button);
  await userEvent.keyboard("{Enter}");
  await userEvent.click(input);
  await userEvent.keyboard("{Enter}");

  expect(onSubmit.mock.calls).toEqual([["save"], ["save"], ["save"]]);
});

test("a handler can cancel the submission", async () => {
  const { button, onSubmit } = renderForm(
    <Button onClick={(event) => event.preventDefault()} type="submit">
      Save
    </Button>,
  );

  await userEvent.click(button);
  await userEvent.keyboard("{Enter}");
  await userEvent.keyboard("[Space]");

  expect(onSubmit).not.toHaveBeenCalled();
});

test("Button does not submit a form by default", async () => {
  const { button, onSubmit } = renderForm(<Button>Show more</Button>);

  await userEvent.click(button);
  await userEvent.keyboard("{Enter}");

  expect(onSubmit).not.toHaveBeenCalled();
});

test.each([
  ["submit", "[Space]", "press"],
  ["reset", "[Space]", "press"],
  ["submit", "{Enter}", "form"],
] as const)(
  "a %s with %s completes once when the %s handler starts loading",
  async (type, key, start) => {
    const press = vi.fn<() => void>();
    const click = vi.fn<() => void>();
    const action = vi.fn<() => void>();

    function Form() {
      const [loading, setLoading] = useState(false);

      function handleAction(event: React.SyntheticEvent) {
        event.preventDefault();
        action();

        if (start === "form") {
          setLoading(true);
        }
      }

      return (
        <form onReset={handleAction} onSubmit={handleAction}>
          <Button
            data-target
            loading={loading}
            onClick={click}
            onPress={() => {
              press();

              if (start === "press") {
                setLoading(true);
              }
            }}
            type={type}
          >
            Save
          </Button>
        </form>
      );
    }

    const button = render(<Form />);
    await userEvent.tab();
    await userEvent.keyboard(key);
    expect(button.getAttribute("aria-busy")).toBe("true");
    await userEvent.keyboard("{Enter}[Space]");
    expect(action).toHaveBeenCalledOnce();
    expect(click).toHaveBeenCalledOnce();
    expect(press).toHaveBeenCalledOnce();
  },
);

test("a busy submit button blocks a second submission", async () => {
  const onClick = vi.fn<() => void>();
  const onPress = vi.fn<() => void>();

  const { button, input, onSubmit } = renderForm(
    <Button loading onClick={onClick} onPress={onPress} type="submit">
      Save
    </Button>,
  );

  await userEvent.click(button, { force: true });
  await userEvent.keyboard("{Enter}");
  await userEvent.keyboard("[Space]");
  await userEvent.click(input);
  await userEvent.keyboard("{Enter}");

  expect(onSubmit).not.toHaveBeenCalled();
  expect(onClick).not.toHaveBeenCalled();
  expect(onPress).not.toHaveBeenCalled();
});

test("a reset button restores the form, but not while it is busy", async () => {
  const { button, input } = renderForm(<Button type="reset">Undo</Button>);

  await userEvent.fill(input, "Grace");
  await userEvent.click(button);
  expect(input.value).toBe("Ada");

  const busy = renderForm(
    <Button loading type="reset">
      Undo
    </Button>,
  );

  await userEvent.fill(busy.input, "Grace");
  await userEvent.click(busy.button, { force: true });
  await userEvent.keyboard("{Enter}");
  expect(busy.input.value).toBe("Grace");
});

test("native props and events reach the element unchanged", async () => {
  const ref = createRef<HTMLButtonElement>();
  const onParentKeyDown = vi.fn<() => void>();
  const onFocus = vi.fn<() => void>();

  const button = render(
    <div onKeyDown={onParentKeyDown}>
      <Button
        aria-describedby="hint"
        data-id="save"
        data-target
        onFocus={onFocus}
        onKeyDown={(event) => event.currentTarget.setAttribute("data-key", event.key)}
        ref={ref}
        tabIndex={-1}
        title="Save changes"
      >
        Save
      </Button>
    </div>,
  );

  expect(ref.current).toBe(button);
  expect(button.getAttribute("title")).toBe("Save changes");
  expect(button.getAttribute("aria-describedby")).toBe("hint");
  expect(button.getAttribute("data-id")).toBe("save");
  expect(button.getAttribute("tabindex")).toBe("-1");

  ref.current?.focus();
  await userEvent.keyboard("a");

  expect(onFocus).toHaveBeenCalledOnce();
  expect(button.getAttribute("data-key")).toBe("a");
  expect(onParentKeyDown).toHaveBeenCalledOnce();
});

test("a link navigates by mouse and keyboard, and a handler can stop it", async () => {
  const ref = createRef<HTMLAnchorElement>();
  const onPress = vi.fn<() => void>();

  const link = render(
    <Button as="a" href="#details" onPress={onPress} ref={ref}>
      Details
    </Button>,
  );

  expect(ref.current).toBe(link);

  await userEvent.click(link);
  expect(window.location.hash).toBe("#details");

  window.location.hash = "";
  await userEvent.keyboard("{Enter}");
  expect(window.location.hash).toBe("#details");
  expect(onPress).toHaveBeenCalledTimes(2);

  window.location.hash = "";

  const onClick = vi.fn<(event: MouseEvent) => void>((event) => event.preventDefault());

  const stopped = render(
    <Button as="a" href="#stopped" onClick={onClick}>
      Details
    </Button>,
  );

  await userEvent.click(stopped);
  await userEvent.keyboard("{Enter}");
  expect(onClick).toHaveBeenCalledTimes(2);
  expect(window.location.hash).toBe("");
});

test("an external link opens a new tab and says so, unless the app sets its own target", async () => {
  const target = render(
    <div data-target>
      <Button as="a" href="https://example.com" i18nExternalLinkLabel="(nouvel onglet)">
        Exemple
      </Button>
      <Button
        as="a"
        href="https://example.com"
        i18nExternalLinkLabel="(external)"
        rel="author"
        target="_self"
      >
        Author
      </Button>
      <Button as="a" href="https://example.com" variant="reset">
        Plain
      </Button>
      <Button as="a" href="/details">
        Details
      </Button>
    </div>,
  );

  const links = [...target.children].map((link) => [
    link.getAttribute("rel"),
    link.getAttribute("target"),
    link.querySelectorAll("svg").length,
  ]);

  expect(links).toEqual([
    ["noreferrer noopener", "_blank", 1],
    ["author", "_self", 1],
    ["noreferrer noopener", "_blank", 0],
    [null, null, 1],
  ]);

  await expect
    .element(page.elementLocator(target.children[0]!))
    .toHaveAccessibleName("Exemple (nouvel onglet)");
  await expect.element(page.elementLocator(target.children[3]!)).toHaveAccessibleName("Details");

  const size = resolve("width", lightTheme.sizings.sizeIcon30);

  for (const icon of target.querySelectorAll("svg")) {
    expect(computed(icon, "width")).toBe(size);
    expect(computed(icon, "height")).toBe(size);
    expect(computed(icon, "stroke")).toBe(computed(icon.closest("a")!, "color"));
  }
});

test("a link has no added icon when its content is not only text", () => {
  const link = render(
    <Button as="a" href="https://example.com">
      <span>Example</span>
    </Button>,
  );

  expect(link.querySelector("svg")).toBeNull();
  expect(link.getAttribute("target")).toBe("_blank");
});

test("the arrow moves while a mouse is on the link", async () => {
  const link = render(
    <Button as="a" href="#details">
      Details
    </Button>,
  );

  await userEvent.unhover(link);

  const arrow = link.querySelector("svg")!;
  const start = arrow.getBoundingClientRect().left;

  await userEvent.hover(link);
  await expect.poll(() => arrow.getBoundingClientRect().left).toBe(start + 4);
});

test("a native popover target works with the mouse, Enter and Space", async () => {
  const onParentClick = vi.fn<() => void>();
  const onPress = vi.fn<() => void>();
  const onClick = vi.fn<() => void>();

  const target = render(
    <div data-target onClick={onParentClick}>
      <Button onClick={onClick} onPress={onPress} popoverTarget="info">
        Details
      </Button>
      <div id="info" popover="auto">
        More information
      </div>
    </div>,
  );

  const button = target.querySelector("button")!;
  const panel = target.querySelector("#info")!;

  await userEvent.click(button);
  expect(panel.matches(":popover-open")).toBe(true);
  await userEvent.keyboard("{Enter}");
  expect(panel.matches(":popover-open")).toBe(false);
  await userEvent.keyboard("[Space]");
  expect(panel.matches(":popover-open")).toBe(true);
  expect(onClick).toHaveBeenCalledTimes(3);
  expect(onPress).toHaveBeenCalledTimes(3);
  expect(onParentClick).not.toHaveBeenCalled();
});

async function activate(control: HTMLButtonElement, key: string) {
  control.focus();

  if (key === "mouse") {
    await userEvent.click(control, { force: true });
  } else {
    await userEvent.keyboard(key);
  }
}

test("a native dialog command runs once per activation and respects cancellation", async () => {
  const command = { command: "show-modal", commandfor: "details" };
  const onCommand = vi.fn<() => void>();
  const onPress = vi.fn<() => void>();
  const onClick = vi.fn<(event: MouseEvent) => void>();

  const target = render(
    <div data-target>
      <Button {...command} onClick={onClick} onPress={onPress}>
        Details
      </Button>
      <Button {...command} loading>
        Loading
      </Button>
      <Button {...command} disabled>
        Disabled
      </Button>
      <dialog id="details">More information</dialog>
    </div>,
  );

  const [button, loading, disabled] = target.querySelectorAll("button");
  const dialog = target.querySelector("dialog")!;
  dialog.addEventListener("command", onCommand);

  for (const key of ["mouse", "{Enter}", "[Space]"]) {
    await activate(button!, key);
    expect(dialog.matches(":modal")).toBe(true);
    dialog.close();
  }

  expect(onCommand).toHaveBeenCalledTimes(3);
  expect(onPress).toHaveBeenCalledTimes(3);
  expect(onClick).toHaveBeenCalledTimes(3);

  onClick.mockImplementation((event) => event.preventDefault());

  for (const key of ["mouse", "{Enter}", "[Space]"]) {
    await activate(button!, key);
    await activate(loading!, key);
    expect(dialog.open).toBe(false);
  }

  await userEvent.click(disabled!, { force: true });
  expect(onCommand).toHaveBeenCalledTimes(3);
  expect(onClick).toHaveBeenCalledTimes(6);
});
