import {
  AIChatLog,
  AIChatMessage,
  AIChatMessageAuthor,
  AIChatMessageBody,
  AIChatMessageLoading,
} from "@insert-ui/react";

export default function Example() {
  return (
    <AIChatLog aria-label="Loading">
      <AIChatMessage variant="bot">
        <AIChatMessageAuthor>Good Bot</AIChatMessageAuthor>
        <AIChatMessageBody>
          <AIChatMessageLoading />
        </AIChatMessageBody>
      </AIChatMessage>
    </AIChatLog>
  );
}
