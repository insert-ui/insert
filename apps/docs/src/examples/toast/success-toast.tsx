import { Anchor, Box, Button, Toast, ToastRegion } from "@insert-ui/react";
import { useId, useRef, useState, type ReactNode } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { UNSTABLE_ToastQueue as ToastQueue } from "react-aria-components/Toast";

export default function SuccessToast() {
  const target = useId();
  const container = useRef<HTMLDivElement>(null);
  const [queue] = useState(() => new ToastQueue<ReactNode>({ maxVisibleToasts: 3 }));

  return (
    <Box ref={container}>
      <Button
        onPress={() =>
          queue.add(
            <>
              Your email address has been updated.{" "}
              <Anchor href={"#" + target}>View your profile</Anchor>.
            </>,
          )
        }
      >
        Update email address
      </Button>
      <Box as="p" id={target} tabIndex={-1}>
        Profile · alex@example.com
      </Box>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <ToastRegion i18nLabel="Notifications" queue={queue}>
          {({ toast }) => (
            <Toast
              i18nDismissLabel="Dismiss notification"
              i18nLabel="Success"
              toast={toast}
              variant="success"
            >
              {toast.content}
            </Toast>
          )}
        </ToastRegion>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
