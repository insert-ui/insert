"use client";

import { createContext, useContext } from "react";

export const offsets = {
  avatar: {
    sizeIcon100: [30, -6],
    sizeIcon110: [38, -6],
    sizeIcon20: [10, -3],
    sizeIcon30: [10, -3],
    sizeIcon40: [13, -5],
    sizeIcon50: [16, -4],
    sizeIcon60: [16, -4],
    sizeIcon70: [19, -3],
    sizeIcon80: [24, -4],
    sizeIcon90: [24, -4],
  },
  badge: {
    sizeIcon100: [34, -6],
    sizeIcon110: [42, -2],
    sizeIcon50: [16, -8],
    sizeIcon60: [16, -8],
    sizeIcon70: [19, -7],
    sizeIcon80: [25, -5],
    sizeIcon90: [25, -5],
  },
  icon: {
    sizeIcon100: [30, -6],
    sizeIcon110: [38, -6],
    sizeIcon20: [11, -3],
    sizeIcon30: [11, -3],
    sizeIcon40: [13, -5],
    sizeIcon50: [16, -4],
    sizeIcon60: [16, -4],
    sizeIcon70: [17, -5],
    sizeIcon80: [22, -6],
    sizeIcon90: [22, -6],
  },
} as const;

export type Placement = {
  [Type in keyof typeof offsets]: { cornerOrnamentType: Type; size: keyof (typeof offsets)[Type] };
}[keyof typeof offsets] & { position?: "top_end" | "bottom_end" };

export const CornerOrnamentContext = createContext<{
  cornerOrnamentType: Placement["cornerOrnamentType"];
  position: NonNullable<Placement["position"]>;
  size: Placement["size"];
  start: number;
  top: number;
} | null>(null);

export function useCornerOrnament() {
  const value = useContext(CornerOrnamentContext);

  if (!value) {
    throw new Error("Wrap CornerOrnament and CornerOrnamentBase in CornerOrnamentContainer.");
  }

  return value;
}
