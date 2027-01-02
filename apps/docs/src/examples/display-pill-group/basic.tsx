import { DisplayPill, DisplayPillGroup, Icon } from "@insert-ui/react";
import IconNetwork from "@tabler/icons-react/icons/IconNetwork";
import IconShieldCheck from "@tabler/icons-react/icons/IconShieldCheck";

export default function BasicExample() {
  return (
    <DisplayPillGroup aria-label="Products">
      <DisplayPill>Notify</DisplayPill>
      <DisplayPill>Proxy</DisplayPill>
      <DisplayPill>
        <Icon decorative icon={IconShieldCheck} size="sizeIcon10" />
        Verify
      </DisplayPill>
      <DisplayPill>
        <Icon decorative icon={IconNetwork} size="sizeIcon10" />
        Interconnect
      </DisplayPill>
      <DisplayPill>Transcriptions</DisplayPill>
      <DisplayPill>Chat</DisplayPill>
    </DisplayPillGroup>
  );
}
