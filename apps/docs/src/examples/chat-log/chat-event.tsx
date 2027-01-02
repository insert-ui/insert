import { ChatEvent, ChatLog } from "@insert-ui/react";

export default function ChatEventExample() {
  return (
    <ChatLog aria-label="Chat event">
      <ChatEvent>
        <strong>Gibby Radki</strong> has joined the chat ・ 11:56 AM
      </ChatEvent>
    </ChatLog>
  );
}
