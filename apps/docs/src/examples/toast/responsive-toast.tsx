import { Box, Button, Toast, ToastRegion } from "@insert-ui/react";
import { useRef, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import {
  UNSTABLE_ToastList as ToastList,
  UNSTABLE_ToastQueue as ToastQueue,
} from "react-aria-components/Toast";

export default function ResponsiveToast() {
  const container = useRef<HTMLDivElement>(null);
  const [queue] = useState(() => new ToastQueue<string>({ maxVisibleToasts: 3 }));

  return (
    <Box ref={container}>
      <Button onPress={() => queue.add("Selection saved to your profile.")}>Save selection</Button>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <ToastRegion
          i18nLabel="Notifications"
          left={["token(spacings.space40)", "auto"]}
          queue={queue}
        >
          <Box
            as={ToastList<string>}
            display="grid"
            gap="space40"
            gridTemplateColumns="minmax(0, 1fr)"
            listStyle="none"
            margin="space0"
            padding="space0"
          >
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
          </Box>
        </ToastRegion>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
