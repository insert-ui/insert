import { Text, Box, Button, Toast, ToastRegion } from "@insert-ui/react";
import { useRef, useState, type ReactNode } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { UNSTABLE_ToastQueue as ToastQueue } from "react-aria-components/Toast";

export default function NeutralToast() {
  const container = useRef<HTMLDivElement>(null);
  const [queue] = useState(() => new ToastQueue<ReactNode>({ maxVisibleToasts: 3 }));

  return (
    <Box ref={container}>
      <Button
        onPress={() =>
          queue.add(
            <Text as="span" color="colorTextNeutral">
              Your function is currently being deployed.
            </Text>,
          )
        }
      >
        Deploy function
      </Button>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <ToastRegion i18nLabel="Notifications" queue={queue}>
          {({ toast }) => (
            <Toast
              i18nDismissLabel="Dismiss notification"
              i18nLabel="Information"
              toast={toast}
              variant="neutral"
            >
              {toast.content}
            </Toast>
          )}
        </ToastRegion>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
