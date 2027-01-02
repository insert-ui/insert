import { useState } from "react";
import IconThumbUp from "@tabler/icons-react/icons/IconThumbUp";
import IconThumbDown from "@tabler/icons-react/icons/IconThumbDown";
import IconRefresh from "@tabler/icons-react/icons/IconRefresh";
import IconCopy from "@tabler/icons-react/icons/IconCopy";
import {
  AIChatLog,
  AIChatMessage,
  AIChatMessageActionCard,
  AIChatMessageActionGroup,
  AIChatMessageAuthor,
  AIChatMessageBody,
  Box,
  Button,
  Icon,
} from "@insert-ui/react";

export default function Example() {
  const [helpful, setHelpful] = useState<boolean>();
  const [short, setShort] = useState(false);
  const [status, setStatus] = useState("");

  const answer = short
    ? "Error 30003 means the phone is unreachable."
    : "The destination phone is unavailable or turned off. It may be a landline or a phone that does not support SMS.";

  async function copy() {
    try {
      await navigator.clipboard.writeText(answer);
      setStatus("Copied");
    } catch {
      setStatus("Select the answer and copy it manually.");
    }
  }

  return (
    <AIChatLog aria-label="Feedback">
      <AIChatMessage variant="bot">
        <AIChatMessageAuthor>Good Bot</AIChatMessageAuthor>
        <AIChatMessageBody>{answer}</AIChatMessageBody>
        <AIChatMessageActionGroup>
          <AIChatMessageActionCard aria-label="Feedback form">
            Is this helpful?
            <Button
              aria-pressed={helpful === true}
              onPress={() => setHelpful(true)}
              size="reset"
              variant="reset"
            >
              <Icon icon={IconThumbUp} title="Helpful" />
            </Button>
            <Button
              aria-pressed={helpful === false}
              onPress={() => setHelpful(false)}
              size="reset"
              variant="reset"
            >
              <Icon icon={IconThumbDown} title="Not helpful" />
            </Button>
          </AIChatMessageActionCard>
          <AIChatMessageActionCard aria-label="Rewrite and copy buttons">
            <Button
              onPress={() => {
                setShort(!short);
                setStatus("");
              }}
              size="reset"
              variant="reset"
            >
              <Icon decorative icon={IconRefresh} /> Rewrite
            </Button>
            <Button
              onPress={() => {
                void copy();
              }}
              size="reset"
              variant="reset"
            >
              <Icon decorative icon={IconCopy} /> Copy
            </Button>
          </AIChatMessageActionCard>
        </AIChatMessageActionGroup>
        <Box role="status">{status}</Box>
      </AIChatMessage>
    </AIChatLog>
  );
}
