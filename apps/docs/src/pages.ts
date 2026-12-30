import { Box, Palette, Type } from "lucide-react";

export const pages = [
  { Icon: Palette, label: "Tokens", to: "/tokens" },
  { Icon: Box, label: "Box", to: "/box" },
  { Icon: Type, label: "Text", to: "/text" },
] as const;

export type PagePath = (typeof pages)[number]["to"];
