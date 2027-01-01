import { Icon, MediaBody, MediaFigure, MediaObject } from "@insert-ui/react";
import IconAlertTriangle from "@tabler/icons-react/icons/IconAlertTriangle";

export default function TheAlertComponent() {
  return (
    <MediaObject
      as="div"
      backgroundColor="colorBackgroundWarningWeakest"
      borderRadius="borderRadius20"
      padding="space40"
    >
      <MediaFigure spacing="space40">
        <Icon color="colorTextWarningStrong" icon={IconAlertTriangle} title="Warning" />
      </MediaFigure>
      <MediaBody>
        <strong>Chimamanda Ngozi Adichie:</strong> Racism should never have happened and so you
        don&apos;t get a cookie for reducing it.
      </MediaBody>
    </MediaObject>
  );
}
