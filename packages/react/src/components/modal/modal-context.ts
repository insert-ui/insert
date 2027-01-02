"use client";

import { createContext } from "react";

export const ModalContext = /* @__PURE__ */ createContext<{ onDismiss: () => void } | null>(null);
