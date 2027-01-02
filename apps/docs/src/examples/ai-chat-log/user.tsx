import { AIChatLog, AIChatMessage, AIChatMessageAuthor, AIChatMessageBody } from "@insert-ui/react";

export default function Example() {
  return (
    <AIChatLog aria-label="User">
      <AIChatMessage variant="user">
        <AIChatMessageAuthor>You</AIChatMessageAuthor>
        <AIChatMessageBody>
          I would like some information on Twilio error codes for undelivered messages.
        </AIChatMessageBody>
      </AIChatMessage>
    </AIChatLog>
  );
}
