import { createRef } from "react";
import { expect, test, vi } from "vitest";
import { page, userEvent } from "vitest/browser";
import { computed, render } from "../../../browser-setup/render.ts";
import { Box } from "../box/index.ts";
import { AspectRatio } from "./index.ts";

test.each(["img", "video", "iframe", "embed", "object"] as const)(
  "%s fills the reserved frame before and after loading and resizing",
  async (Media) => {
    const container = render(
      <div style={{ width: 400 }}>
        <AspectRatio ratio="4:3">
          <Media
            height={315}
            src={Media === "embed" ? "data:text/html,Preview" : undefined}
            title="Document preview"
            width={560}
          />
        </AspectRatio>
        <p>Next item</p>
      </div>,
    );

    const frame = container.firstElementChild!;
    const media = container.querySelector(Media)!;
    const next = container.lastElementChild!;
    const before = next.getBoundingClientRect().top;

    function checkSize(width: number, height: number) {
      const bounds = frame.getBoundingClientRect();
      expect(bounds.width).toBe(width);
      expect(bounds.height).toBe(height);
      expect(media.getBoundingClientRect().toJSON()).toEqual(bounds.toJSON());
    }

    checkSize(400, 300);
    const image = container.querySelector("img");
    const video = container.querySelector("video");
    const iframe = container.querySelector("iframe");

    if (image) {
      image.src =
        "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' width='800' height='100'/>";
      await image.decode();
      expect(computed(image, "object-fit")).toBe("contain");
    } else if (video) {
      const canvas = document.createElement("canvas");
      const stream = canvas.captureStream();
      video.muted = true;
      video.srcObject = stream;
      canvas.getContext("2d")!.fillRect(0, 0, 300, 150);
      await video.play();
      expect(video.videoWidth).toBe(300);
      expect(computed(video, "object-fit")).toBe("contain");

      for (const track of stream.getTracks()) {
        track.stop();
      }
    } else if (iframe) {
      iframe.srcdoc = "<p>Document</p>";
      await vi.waitFor(() => expect(iframe.contentDocument?.body.textContent).toBe("Document"));
    }

    checkSize(400, 300);
    expect(next.getBoundingClientRect().top).toBe(before);
    container.setAttribute("style", "width: 200px");
    checkSize(200, 150);
  },
);

test("the div exposes its ref, attributes, events and responsive style overrides", async () => {
  const ref = createRef<HTMLDivElement>();
  const click = vi.fn();

  const frame = render(
    <AspectRatio
      aria-label="Preview"
      aspectRatio={{ sm: "1 / 1" }}
      className="preview"
      onClick={click}
      ratio="5:8"
      ref={ref}
      role="group"
      style={{ width: 200 }}
    >
      Preview
    </AspectRatio>,
  );

  expect(frame.tagName).toBe("DIV");
  expect(ref.current).toBe(frame);
  expect(frame.classList.contains("preview")).toBe(true);
  expect(frame.getAttribute("aria-label")).toBe("Preview");
  await page.viewport(399, 600);
  expect(frame.getBoundingClientRect().height).toBe(320);
  await page.viewport(400, 600);
  expect(frame.getBoundingClientRect().height).toBe(200);
  await userEvent.click(frame);
  expect(click).toHaveBeenCalledOnce();
});

test("hidden collapses the frame and hidden until found preserves its size", () => {
  const frame = render(
    <AspectRatio display="grid" hidden ratio="4:3" style={{ width: 400 }}>
      Preview
    </AspectRatio>,
  );

  expect(frame.getBoundingClientRect().height).toBe(0);

  for (const value of ["until-found", "Until-Found", "UNTIL-FOUND"]) {
    frame.setAttribute("hidden", value);
    expect(computed(frame, "display")).toBe("grid");
    expect(computed(frame, "content-visibility")).toBe("hidden");
    expect(frame.getBoundingClientRect().height).toBe(300);
  }
});

test("a flex row shares space with the frame and respects responsive widths", async () => {
  const row = render(
    <Box alignItems="flex-start" display="flex" style={{ width: 480 }}>
      <AspectRatio ratio="16:9" width={{ md: "size20" }}>
        <img alt="Preview" height={180} width={320} />
      </AspectRatio>
      <Box flexShrink={0} style={{ width: 96 }}>
        Details
      </Box>
    </Box>,
  );

  const image = row.querySelector("img")!;
  const details = row.lastElementChild!;
  await page.viewport(800, 600);
  expect(image.getBoundingClientRect()).toMatchObject({ height: 216, width: 384 });
  expect(details.getBoundingClientRect().left).toBe(image.getBoundingClientRect().right);
  expect(details.getBoundingClientRect().right).toBe(row.getBoundingClientRect().right);
  await page.viewport(1100, 600);
  expect(image.getBoundingClientRect()).toMatchObject({ height: 108, width: 192 });
});

test("a nested layout reserves space below a video for its caption", () => {
  const frame = render(
    <AspectRatio ratio="16:9" style={{ width: 480 }}>
      <Box display="flex" flexDirection="column" inset={0} position="absolute">
        <video aria-label="Preview" style={{ flex: 1, minHeight: 0 }} />
        <Box style={{ height: 24 }}>Caption</Box>
      </Box>
    </AspectRatio>,
  );

  const video = frame.querySelector("video")!;
  const caption = video.nextElementSibling!.getBoundingClientRect();
  expect(video.getBoundingClientRect().bottom).toBe(caption.top);
  expect(caption.height).toBe(24);
  expect(caption.bottom).toBe(frame.getBoundingClientRect().bottom);
});
