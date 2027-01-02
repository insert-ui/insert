"use client";

import type { JSX } from "react";
import { ChatEntries } from "../chat-log/chat-logger.tsx";
import { AIChatLog, type AIChatLogProps } from "./ai-chat-log.tsx";
import type { AIChat } from "./use-ai-chat-logger.ts";

export type AIChatLoggerProps = AIChatLogProps & { aiChats: Array<AIChat>; children?: never };

export function AIChatLogger({ aiChats, ...props }: AIChatLoggerProps): JSX.Element {
  return (
    <AIChatLog {...props}>
      <ChatEntries chats={aiChats} />
    </AIChatLog>
  );
}
