import { Box, Button, Toast, ToastRegion, type ToastVariants } from "@insert-ui/react";
import { useRef, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { UNSTABLE_ToastQueue as ToastQueue } from "react-aria-components/Toast";

const quotes = {
  error: [
    "Error",
    "Chimamanda Ngozi Adichie",
    "Racism should never have happened and so you don't get a cookie for reducing it.",
  ],
  neutral: [
    "Information",
    "Martin Luther King, Jr.",
    "We may have all come on different ships, but we’re in the same boat now.",
  ],
  success: [
    "Success",
    "Toni Morrison",
    "You wanna fly, you got to give up the shit that weighs you down.",
  ],
  warning: [
    "Warning",
    "James Baldwin",
    "Love takes off masks that we fear we cannot live without and know we cannot live within.",
  ],
} as const;

export default function Examples() {
  const container = useRef<HTMLDivElement>(null);
  const [queue] = useState(() => new ToastQueue<ToastVariants>({ maxVisibleToasts: 3 }));

  return (
    <Box display="flex" flexWrap="wrap" gap="space40" ref={container}>
      {(["neutral", "warning", "error", "success"] as const).map((variant) => (
        <Button key={variant} onPress={() => queue.add(variant)} variant="secondary">
          {quotes[variant][0]}
        </Button>
      ))}
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <ToastRegion i18nLabel="Quotations" queue={queue}>
          {({ toast }) => {
            const [label, author, quote] = quotes[toast.content];

            return (
              <Toast
                i18nDismissLabel="Dismiss quotation"
                i18nLabel={label}
                toast={toast}
                variant={toast.content}
              >
                <strong>{author}:</strong> {quote}
              </Toast>
            );
          }}
        </ToastRegion>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
