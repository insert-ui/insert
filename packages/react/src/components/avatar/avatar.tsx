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

function initials(name: string) {
  const words = name.trim().split(/\s+/u);

  return (words[0]?.charAt(0) ?? "") + (words.length > 1 ? words.at(-1)?.charAt(0) : "");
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
      tone={src == null ? color : "image"}
      variant={group?.variant ?? variant}
    >
      {src != null ? (
        <Box alt={name} as="img" src={src} title={name} />
      ) : icon ? (
        <Icon icon={icon} title={name} />
      ) : (
        <Box as="abbr" textDecoration="none" title={name}>
          {initials(name)}
        </Box>
      )}
    </Frame>
  );
}
