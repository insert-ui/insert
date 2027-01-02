import { Box, Button, Toast, ToastRegion } from "@insert-ui/react";
import { useRef, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { UNSTABLE_ToastQueue as ToastQueue } from "react-aria-components/Toast";

export default function Internationalization() {
  const container = useRef<HTMLDivElement>(null);
  const [queue] = useState(() => new ToastQueue<string>({ maxVisibleToasts: 3 }));

  return (
    <Box lang="es" ref={container}>
      <Button onPress={() => queue.add("Soy una notificación")}>Mostrar notificación</Button>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <ToastRegion i18nLabel="Notificaciones" queue={queue}>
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
      </UNSAFE_PortalProvider>
    </Box>
  );
}
