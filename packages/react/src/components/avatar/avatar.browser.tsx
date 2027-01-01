import IconUser from "@tabler/icons-react/icons/IconUser";
import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render, resolve } from "../../../browser-setup/render.ts";
import { lightTheme } from "../../tokens/index.ts";
import { MediaBody, MediaFigure, MediaObject } from "../media-object/index.ts";
import { Avatar, AvatarGroup } from "./index.ts";

test("initials identify the first and last names and keep a single initial", () => {
  const row = render(
    <div>
      <Avatar name="Chimamanda Ngozi Adichie" />
      <Avatar name="Imani" />
    </div>,
  );

  const first = row.firstElementChild!;
  expect(first.textContent).toBe("CA");
  expect(first.querySelector("abbr")?.title).toBe("Chimamanda Ngozi Adichie");
  expect(row.lastElementChild?.textContent).toBe("I");
  expect(first.getBoundingClientRect().width).toBe(32);
  expect(computed(first, "border-radius")).toBe("50%");
  expect(computed(first, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundUser),
  );
});

const portrait =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='30' height='40'/%3E";

test("a loaded image takes priority over the icon and keeps the full name", async () => {
  const frame = render(
    <Avatar color="decorative20" icon={IconUser} name="Maria Ardovini" src={portrait} />,
  );

  const image = frame.querySelector("img")!;
  await image.decode();
  expect(image.alt).toBe("Maria Ardovini");
  expect(image.title).toBe(image.alt);
  expect(image.width).toBe(32);
  expect(image.height).toBe(32);
  expect(computed(image, "object-fit")).toBe("cover");
  expect(frame.querySelector("svg")).toBeNull();
  expect(computed(frame, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundBody),
  );
});

test("responsive sizes scale the frame, text and named drawing together", async () => {
  const group = render(
    <AvatarGroup size={["sizeIcon10", "sizeIcon70", null, "sizeIcon110"]} variant="entity">
      <Avatar name="Toni Morrison" size="sizeIcon50" />
      <Avatar icon={IconUser} name="User" variant="user" />
    </AvatarGroup>,
  );

  await expect.element(page.getByRole("img", { name: "User" })).toBeVisible();

  for (const [viewport, width, font, icon] of [
    [399, 16, 10, 16],
    [400, 32, 12, 20],
    [1024, 32, 12, 20],
    [1232, 64, 24, 40],
  ] as const) {
    await page.viewport(viewport, 600);
    const first = group.firstElementChild!;
    expect(first.getBoundingClientRect().width).toBe(width);
    expect(computed(first, "font-size")).toBe(font + "px");
    expect(computed(first, "line-height")).toBe(width + "px");
    expect(group.querySelector("svg")!.getBoundingClientRect().width).toBe(icon);
    expect(computed(group.lastElementChild!, "border-radius")).toBe(
      resolve("border-radius", lightTheme.radii.borderRadius30),
    );
  }
});

test.each(["ltr", "rtl"])("groups overlap in %s without shrinking beside a long name", (dir) => {
  const row = render(
    <MediaObject as="div" dir={dir} style={{ width: 180 }} verticalAlign="center">
      <MediaFigure as="div" spacing="space40">
        <AvatarGroup size="sizeIcon80" variant="user">
          <Avatar name="Alice" />
          <Avatar name="Bob" />
        </AvatarGroup>
      </MediaFigure>
      <MediaBody as="div">Alexandria Montgomery-Washington</MediaBody>
    </MediaObject>,
  );

  const [a, b] = [...row.querySelectorAll("abbr")].map((item) =>
    item.parentElement!.getBoundingClientRect(),
  );

  expect(a!.width).toBe(40);
  expect(dir === "ltr" ? a!.right - b!.left : b!.right - a!.left).toBe(8);
  expect(row.scrollWidth).toBe(row.clientWidth);
  expect(row.lastElementChild!.clientHeight).toBeGreaterThan(40);
});

test("hidden avatars and groups take no space", () => {
  const row = render(
    <div>
      <Avatar hidden name="Hidden" />
      <AvatarGroup hidden size="sizeIcon40" variant="entity">
        <Avatar name="Hidden too" />
      </AvatarGroup>
    </div>,
  );

  expect(row.clientHeight).toBe(0);
});

test("refs, events, labels and style overrides reach both roots", async () => {
  const group = createRef<HTMLDivElement>();
  const avatar = createRef<HTMLDivElement>();
  const click = vi.fn();
  render(
    <AvatarGroup
      aria-label="Team"
      marginInlineStart="space40"
      onClick={click}
      ref={group}
      role="group"
      size="sizeIcon70"
      variant="entity"
    >
      <Avatar
        _hover={{ backgroundColor: "colorBackgroundPrimary" }}
        backgroundColor="colorBackgroundBody"
        className="member"
        name="Jane"
        ref={avatar}
        style={{ opacity: 0.8 }}
      />
    </AvatarGroup>,
  );
  expect(group.current?.getAttribute("aria-label")).toBe("Team");
  expect(computed(group.current!, "margin-inline-start")).toBe("12px");
  expect(avatar.current?.classList.contains("member")).toBe(true);
  expect(computed(avatar.current!, "opacity")).toBe("0.8");
  expect(computed(avatar.current!, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundBody),
  );
  await userEvent.click(avatar.current!);
  expect(click).toHaveBeenCalledOnce();
  expect(computed(avatar.current!, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundPrimary),
  );
});

test.each([
  ["sizeIcon05", 12, 10, 16, 4, 4],
  ["sizeIcon10", 16, 10, 16, 2, 2],
  ["sizeIcon20", 20, 10, 16, 2, 2],
  ["sizeIcon30", 20, 10, 16, 2, 2],
  ["sizeIcon40", 24, 10, 16, 4, 4],
  ["sizeIcon50", 28, 10, 20, 4, 4],
  ["sizeIcon60", 28, 10, 20, 4, 4],
  ["sizeIcon70", 32, 12, 20, 4, 4],
  ["sizeIcon80", 40, 14, 24, 8, 4],
  ["sizeIcon90", 40, 16, 28, 8, 4],
  ["sizeIcon100", 52, 20, 32, 12, 4],
  ["sizeIcon110", 64, 24, 40, 16, 4],
] as const)(
  "%s sets text, drawing and overlap for each shape",
  (size, width, font, icon, user, entity) => {
    const root = render(
      <div>
        {(["user", "entity"] as const).map((variant) => (
          <AvatarGroup key={variant} size={size} variant={variant}>
            <Avatar name="Jane" />
            <Avatar icon={IconUser} name="John" />
          </AvatarGroup>
        ))}
      </div>,
    );

    for (const [index, group] of [...root.children].entries()) {
      const first = group.firstElementChild!;
      const second = group.lastElementChild!;
      expect(first.clientWidth).toBe(width);
      expect(first.clientHeight).toBe(width);
      expect(computed(first, "font-size")).toBe(font + "px");
      expect(computed(first, "line-height")).toBe(width + "px");
      expect(second.querySelector("svg")!.getBoundingClientRect().width).toBe(icon);
      expect(first.getBoundingClientRect().right - second.getBoundingClientRect().left).toBe(
        index === 0 ? user : entity,
      );
    }
  },
);

test.each(["10", "20", "30", "40"] as const)(
  "decorative%s uses matching text, background and border",
  (suffix) => {
    const frame = render(<Avatar color={`decorative${suffix}`} name="Toni Morrison" />);
    expect(computed(frame, "color")).toBe(
      resolve("color", lightTheme.textColors[`colorTextDecorative${suffix}`]),
    );
    expect(computed(frame, "background-color")).toBe(
      resolve(
        "background-color",
        lightTheme.backgroundColors[`colorBackgroundDecorative${suffix}Weakest`],
      ),
    );
    expect(computed(frame, "box-shadow")).toBe(
      resolve("box-shadow", lightTheme.boxShadows[`shadowBorderDecorative${suffix}Weaker`]),
    );
  },
);

test("blank sources keep the icon or complete initials and use the selected color", async () => {
  const row = render(
    <div>
      <Avatar color="decorative20" name="👩🏽‍💻 Support" src="" />
      <Avatar name="Ána Smith" src="  " />
      <Avatar icon={IconUser} name="Alex" src="  " />
    </div>,
  );

  expect(row.querySelector("img")).toBeNull();
  expect(row.firstElementChild?.textContent).toBe("👩🏽‍💻S");
  expect(row.children[1]?.textContent).toBe("ÁS");
  expect(computed(row.firstElementChild!, "background-color")).toBe(
    resolve("background-color", lightTheme.backgroundColors.colorBackgroundDecorative20Weakest),
  );
  await expect.element(page.getByRole("img", { name: "Alex" })).toBeVisible();
});

test.each(["ltr", "rtl"])(
  "wrapped rows start flush in %s and fit exactly at the breakpoint",
  (dir) => {
    const group = render(
      <AvatarGroup dir={dir} size="sizeIcon110" style={{ width: 150 }} variant="user">
        <Avatar name="Alice" />
        <Avatar name="Bob" />
        <Avatar name="Chris" />
      </AvatarGroup>,
    );

    const positions = () =>
      [...group.children].map((child) => {
        const bounds = group.getBoundingClientRect();
        const box = child.getBoundingClientRect();

        return [
          dir === "ltr" ? box.left - bounds.left : bounds.right - box.right,
          box.top - bounds.top,
        ];
      });

    expect(positions()).toEqual([
      [0, 0],
      [48, 0],
      [0, 64],
    ]);
    expect(group.scrollWidth).toBe(group.clientWidth);
    group.setAttribute("style", "width:160px");
    expect(positions()).toEqual([
      [0, 0],
      [48, 0],
      [96, 0],
    ]);
  },
);

test("until-found stays in layout regardless of case", () => {
  const row = render(
    <div>
      <Avatar name="Jane" />
      <AvatarGroup size="sizeIcon70" variant="user">
        <Avatar name="John" />
      </AvatarGroup>
    </div>,
  );

  for (const item of row.children) {
    item.setAttribute("hidden", "Until-Found");
    expect(computed(item, "display")).toBe("flex");
  }
});

test("responsive style overrides preserve defaults below the breakpoint", async () => {
  const group = render(
    <AvatarGroup alignItems={{ sm: "flex-start" }} size="sizeIcon70" variant="entity">
      <Avatar borderRadius={{ sm: "borderRadius0" }} name="Jane" width={{ sm: "sizeIcon90" }} />
    </AvatarGroup>,
  );

  const avatar = group.firstElementChild!;
  await page.viewport(399, 600);
  expect(computed(group, "align-items")).toBe("center");
  expect(computed(avatar, "border-radius")).toBe(
    resolve("border-radius", lightTheme.radii.borderRadius30),
  );
  expect(avatar.clientWidth).toBe(32);
  await page.viewport(400, 600);
  expect(computed(group, "align-items")).toBe(resolve("align-items", "flex-start"));
  expect(computed(avatar, "border-radius")).toBe("0px");
  expect(avatar.clientWidth).toBe(40);
});

test.each(["ltr", "rtl"])("only members in layout contribute to group width in %s", (dir) => {
  const row = render(
    <div dir={dir} style={{ display: "flex" }}>
      <AvatarGroup size="sizeIcon110" variant="user">
        {[]}
      </AvatarGroup>
      <AvatarGroup size="sizeIcon110" variant="user">
        <Avatar hidden name="A" />
      </AvatarGroup>
      <AvatarGroup size="sizeIcon110" variant="user">
        <Avatar name="A" />
      </AvatarGroup>
      <AvatarGroup size="sizeIcon110" variant="user">
        <Avatar name="A" />
        <Avatar name="B" />
      </AvatarGroup>
    </div>,
  );

  const widths = () => Array.from(row.children, (group) => group.clientWidth);
  expect(widths()).toEqual([0, 0, 64, 112]);
  row.children[1]!.firstElementChild!.setAttribute("hidden", "Until-Found");
  expect(widths()).toEqual([0, 64, 64, 112]);
});
