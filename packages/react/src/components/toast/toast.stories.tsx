import { Box, Button, Toast, ToastRegion, type ToastVariants } from "@insert-ui/react";
import { useState, type ReactNode } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { UNSTABLE_ToastQueue as ToastQueue } from "react-aria-components/Toast";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

function ThemedPortal({ children }: { children: ReactNode }) {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);

  return (
    <Box ref={setContainer}>
      {container && (
        <UNSAFE_PortalProvider getContainer={() => container}>{children}</UNSAFE_PortalProvider>
      )}
    </Box>
  );
}

const meta = preview.meta({
  decorators: [
    (Story) => (
      <ThemedPortal>
        <Story />
      </ThemedPortal>
    ),
  ],
  title: "Toast",
});

const messages = {
  error: ["Error", "There was an error when deleting the profile. Please try again."],
  neutral: ["Information", "Your function is currently being deployed."],
  success: ["Success", "Your email address has been updated."],
  warning: [
    "Warning",
    "The phone number has been deleted. Functions that use this number may fail.",
  ],
} as const;

function Variations({ variant }: { variant: ToastVariants }) {
  const [label, message] = messages[variant];

  const [queue] = useState(() => {
    const notifications = new ToastQueue<string>();
    notifications.add("I am a toast");
    notifications.add(message);

    return notifications;
  });

  return (
    <ToastRegion i18nLabel="Notifications" queue={queue}>
      {({ toast }) =>
        toast.content === message ? (
          <Toast
            i18nDismissLabel="Dismiss notification"
            i18nLabel={label}
            toast={toast}
            variant={variant}
          >
            {toast.content}
          </Toast>
        ) : (
          <Toast
            borderRadius="borderRadius0"
            element="CUSTOM_TOAST"
            i18nLabel={label}
            isDismissible={false}
            padding="space40"
            toast={toast}
            variant={variant}
          >
            {toast.content}
          </Toast>
        )
      }
    </ToastRegion>
  );
}

export const Neutral = meta.story({ render: () => <Variations variant="neutral" /> });

export const Success = meta.story({ render: () => <Variations variant="success" /> });

export const ErrorMessage = meta.story({ render: () => <Variations variant="error" /> });

export const Warning = meta.story({ render: () => <Variations variant="warning" /> });

function Translated() {
  const [queue] = useState(() => {
    const notifications = new ToastQueue<string>();
    notifications.add("Soy una notificación");

    return notifications;
  });

  return (
    <ToastRegion i18nLabel="Notificaciones" lang="es" queue={queue}>
      {({ toast }) => (
        <Toast
          i18nDismissLabel="Cerrar notificación"
          i18nLabel="Información"
          toast={toast}
          variant="neutral"
        >
          {toast.content}
        </Toast>
      )}
    </ToastRegion>
  );
}

export const Spanish = meta.story({ render: () => <Translated /> });

function SaveProfile() {
  const [queue] = useState(() => new ToastQueue<string>({ maxVisibleToasts: 3 }));

  return (
    <>
      <Button onPress={() => queue.add("Selection saved to your profile.", { timeout: 5000 })}>
        Save selection
      </Button>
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
    </>
  );
}

export const AutomaticDismissal = meta.story({ render: () => <SaveProfile /> });
