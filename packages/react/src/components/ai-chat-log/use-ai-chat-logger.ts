"use client";

import type { ReactElement } from "react";
import { useChatEntries } from "../chat-log/use-chat-logger.ts";
import type { AIMessageVariants } from "./context.ts";

export type AIChat = { content: ReactElement; id: string; variant: AIMessageVariants };

export type AIPartialIDChat = Omit<AIChat, "id"> & { id?: string };

export function useAIChatLogger(...initial: Array<AIPartialIDChat>) {
  const { chats, ...actions } = useChatEntries(...initial);

  return { aiChats: chats, ...actions };
}

export type UseAIChatLogger = typeof useAIChatLogger;
