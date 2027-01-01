"use client";

import { type JSX, useContext } from "react";
import { styled } from "../../../styled-system/jsx/index.js";
import type { SizingToken } from "../../tokens/types.ts";
import { Box, type BoxProps } from "../box/index.ts";
import { Icon, type IconProps } from "../icon/index.ts";
import { AvatarGroupContext } from "./avatar-group.tsx";
import { avatarStyles } from "./avatar.styles.ts";

type Size = Extract<SizingToken, `sizeIcon${string}`>;

export type AvatarContentProps = {
  icon?: IconProps["icon"];
  name: string;
  size?: Size | readonly [Size | null, (Size | null)?, (Size | null)?, (Size | null)?];
  src?: string;
};

export type AvatarProps = AvatarContentProps &
  Omit<BoxProps, "as" | "children" | "size" | "color"> & {
    color?: "default" | "decorative10" | "decorative20" | "decorative30" | "decorative40";
    element?: string;
    variant?: "user" | "entity";
  };

const Frame = /* @__PURE__ */ styled(Box<"div">, avatarStyles);

const intl: Partial<typeof Intl> = Intl;

let graphemes: Intl.Segmenter | undefined;

function initial(word: string) {
  if (!intl.Segmenter) {
    return Array.from(word)[0] ?? "";
  }

  graphemes ??= new intl.Segmenter(undefined, { granularity: "grapheme" });

  return graphemes.segment(word).containing(0)?.segment ?? "";
}

function initials(name: string) {
  const words = name.trim().split(/\s+/u);

  return initial(words[0]!) + (words.length > 1 ? initial(words.at(-1)!) : "");
}

export function Avatar({
  color = "default",
  element = "AVATAR",
  icon,
  name,
  size,
  src,
  variant = "user",
  ...props
}: AvatarProps): JSX.Element {
  const group = useContext(AvatarGroupContext);
  const image = src?.trim();
  const dimensions = group?.size ?? size;
  const [base, sm, md, lg] = [dimensions].flat();

  return (
    <Frame
      {...props}
      data-paste-element={element}
      sizeBase={base ?? "sizeIcon70"}
      sizeLg={lg ?? undefined}
      sizeMd={md ?? undefined}
      sizeSm={sm ?? undefined}
      tone={image ? "image" : color}
      variant={group?.variant ?? variant}
    >
      {image ? (
        <Box alt={name} as="img" src={image} title={name} />
      ) : icon ? (
        <Icon icon={icon} title={name} />
      ) : (
        // Keep the server text when the browser has different Unicode segmentation support.
        <Box as="abbr" suppressHydrationWarning textDecoration="none" title={name}>
          {initials(name)}
        </Box>
      )}
    </Frame>
  );
}
