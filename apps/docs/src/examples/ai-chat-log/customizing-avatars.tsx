import IconUser from "@tabler/icons-react/icons/IconUser";
import { AIChatLog, AIChatMessage, AIChatMessageAuthor } from "@insert-ui/react";

export default function Example() {
  return (
    <AIChatLog aria-label="Customizing avatars">
      <AIChatMessage variant="user">
        <AIChatMessageAuthor avatarIcon={IconUser} avatarName="Gibby Radki">
          You
        </AIChatMessageAuthor>
      </AIChatMessage>
      <AIChatMessage variant="user">
        <AIChatMessageAuthor avatarName="Gibby Radki" avatarSrc="/avatar/avatar8.png">
          You
        </AIChatMessageAuthor>
      </AIChatMessage>
      <AIChatMessage variant="user">
        <AIChatMessageAuthor avatarName="Gibby Radki">You</AIChatMessageAuthor>
      </AIChatMessage>
    </AIChatLog>
  );
}
