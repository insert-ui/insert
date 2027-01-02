import { ChatBookend, ChatBookendItem, ChatLog } from "@insert-ui/react";

export default function ChatBookendExample() {
  return (
    <ChatLog aria-label="Chat bookend">
      <ChatBookend>
        <ChatBookendItem>Today</ChatBookendItem>
        <ChatBookendItem>
          <strong>Chat Started</strong> ・ 3:34pm
        </ChatBookendItem>
      </ChatBookend>
    </ChatLog>
  );
}
