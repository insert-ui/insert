import { Box, Button, Toast, ToastRegion } from "@insert-ui/react";
import { useRef, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { UNSTABLE_ToastQueue as ToastQueue } from "react-aria-components/Toast";

export default function ErrorToast() {
  const container = useRef<HTMLDivElement>(null);
  const [queue] = useState(() => new ToastQueue<string>({ maxVisibleToasts: 3 }));

  return (
    <Box ref={container}>
      <Button
        onPress={() => queue.add("There was an error when deleting the profile. Please try again.")}
      >
        Delete profile
      </Button>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <ToastRegion i18nLabel="Notifications" queue={queue}>
          {({ toast }) => (
            <Toast
              i18nDismissLabel="Dismiss notification"
              i18nLabel="Error"
              toast={toast}
              variant="error"
            >
              {toast.content}
            </Toast>
          )}
        </ToastRegion>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
