import { Alert, Stack, Icon, MediaBody, MediaFigure, MediaObject } from "@insert-ui/react";
import IconAlertTriangle from "@tabler/icons-react/icons/IconAlertTriangle";

export default function TheAlertComponent() {
  const message = (
    <>
      <strong>Chimamanda Ngozi Adichie:</strong> Racism should never have happened and so you
      don&apos;t get a cookie for reducing it.
    </>
  );

  return (
    <Stack gap="space40" orientation="vertical">
      <MediaObject
        as="div"
        backgroundColor="colorBackgroundWarningWeakest"
        borderRadius="borderRadius20"
        padding="space40"
      >
        <MediaFigure spacing="space40">
          <Icon color="colorTextWarningStrong" icon={IconAlertTriangle} title="Warning" />
        </MediaFigure>
        <MediaBody>{message}</MediaBody>
      </MediaObject>
      <Alert i18nWarningLabel="Warning" variant="warning">
        {message}
      </Alert>
    </Stack>
  );
}
