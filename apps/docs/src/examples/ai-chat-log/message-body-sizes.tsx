import { AIChatLog, AIChatMessage, AIChatMessageAuthor, AIChatMessageBody } from "@insert-ui/react";

export default function Example() {
  return (
    <AIChatLog aria-label="Message body sizes">
      <AIChatMessage variant="user">
        <AIChatMessageAuthor>You</AIChatMessageAuthor>
        <AIChatMessageBody size="default">
          I’m a message that should be displayed in compact elements
        </AIChatMessageBody>
      </AIChatMessage>
      <AIChatMessage variant="user">
        <AIChatMessageAuthor>You</AIChatMessageAuthor>
        <AIChatMessageBody size="fullScreen">
          I’m a message that will be displayed in full screen width
        </AIChatMessageBody>
      </AIChatMessage>
    </AIChatLog>
  );
}
