"use client";

import { createContext } from "react";

export type MessageVariants = "inbound" | "outbound";

export const MessageVariantContext = /* @__PURE__ */ createContext<MessageVariants>("inbound");
