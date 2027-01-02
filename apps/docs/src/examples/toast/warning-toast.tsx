import { Anchor, Box, Button, Toast, ToastRegion } from "@insert-ui/react";
import { useId, useRef, useState, type ReactNode } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { UNSTABLE_ToastQueue as ToastQueue } from "react-aria-components/Toast";

export default function WarningToast() {
  const target = useId();
  const container = useRef<HTMLDivElement>(null);
  const [queue] = useState(() => new ToastQueue<ReactNode>({ maxVisibleToasts: 3 }));

  return (
    <Box ref={container}>
      <Button
        onPress={() =>
          queue.add(
            <>
              The phone number has been deleted. Functions that use it may fail.{" "}
              <Anchor href={"#" + target}>Check your functions</Anchor>.
            </>,
          )
        }
      >
        Delete phone number
      </Button>
      <Box as="p" id={target} tabIndex={-1}>
        Functions · Send reminders still uses the deleted number.
      </Box>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <ToastRegion i18nLabel="Notifications" queue={queue}>
          {({ toast }) => (
            <Toast
              i18nDismissLabel="Dismiss notification"
              i18nLabel="Warning"
              toast={toast}
              variant="warning"
            >
              {toast.content}
            </Toast>
          )}
        </ToastRegion>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
