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
  Button,
  Icon,
} from "@insert-ui/react";

export default function Example() {
  return (
    <AIChatLog aria-label="Feedback">
      <AIChatMessage variant="user">
        <AIChatMessageAuthor avatarName="Gibby Radki">You</AIChatMessageAuthor>
        <AIChatMessageBody>Hi, I’m getting errors when sending an SMS.</AIChatMessageBody>
      </AIChatMessage>
      <AIChatMessage variant="bot">
        <AIChatMessageAuthor>Good Bot</AIChatMessageAuthor>
        <AIChatMessageBody>Which error codes did you get?</AIChatMessageBody>
        <AIChatMessageActionGroup>
          <AIChatMessageActionCard aria-label="Feedback form">
            Is this helpful?
            <Button size="reset" variant="reset">
              <Icon icon={IconThumbUp} title="Helpful" />
            </Button>
            <Button size="reset" variant="reset">
              <Icon icon={IconThumbDown} title="Not helpful" />
            </Button>
          </AIChatMessageActionCard>
          <AIChatMessageActionCard aria-label="Rewrite and copy buttons">
            <Button size="reset" variant="reset">
              <Icon decorative icon={IconRefresh} /> Rewrite
            </Button>
            <Button size="reset" variant="reset">
              <Icon decorative icon={IconCopy} /> Copy
            </Button>
          </AIChatMessageActionCard>
        </AIChatMessageActionGroup>
      </AIChatMessage>
    </AIChatLog>
  );
}
