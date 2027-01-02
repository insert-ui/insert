import {
  Box,
  Button,
  Input,
  Label,
  Radio,
  RadioGroup,
  Toast,
  ToastRegion,
  type ToastVariants,
} from "@insert-ui/react";
import { useId, useRef, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { UNSTABLE_ToastQueue as ToastQueue } from "react-aria-components/Toast";

const labels = { error: "Error", neutral: "Neutral", success: "Success", warning: "Warning" };

export default function CreateToast() {
  const container = useRef<HTMLDivElement>(null);
  const messageId = useId();
  const delayId = useId();

  const [queue] = useState(
    () => new ToastQueue<{ message: string; variant: ToastVariants }>({ maxVisibleToasts: 3 }),
  );

  const [variant, setVariant] = useState<ToastVariants>("success");
  const [latest, setLatest] = useState<string>();

  return (
    <Box ref={container}>
      <Box
        as="form"
        display="grid"
        gap="space60"
        onSubmit={(event) => {
          event.preventDefault();
          const fields = new FormData(event.currentTarget);
          const message = String(fields.get("message"));
          const timeout = Number(fields.get("timeout"));

          const key = queue.add(
            { message, variant },
            {
              onClose: () => setLatest((current) => (current === key ? undefined : current)),
              timeout: timeout || undefined,
            },
          );

          setLatest(key);
        }}
      >
        <Box>
          <Label htmlFor={messageId} i18nRequiredLabel="Required" required>
            Message
          </Label>
          <Input
            defaultValue="Nice one, you just pushed a Toast to the Toaster!"
            id={messageId}
            name="message"
            required
          />
        </Box>
        <Box>
          <Label htmlFor={delayId}>Dismiss after (milliseconds)</Label>
          <Input
            disabled={variant !== "success"}
            i18nStepDownLabel="Decrease delay"
            i18nStepUpLabel="Increase delay"
            id={delayId}
            min="0"
            name="timeout"
            placeholder="7000"
            type="number"
          />
        </Box>
        <RadioGroup
          i18nRequiredLabel="Required"
          legend="Variant"
          name="variant"
          onChange={(value) => {
            if (
              value === "neutral" ||
              value === "success" ||
              value === "error" ||
              value === "warning"
            ) {
              setVariant(value);
            }
          }}
          orientation="horizontal"
          required
          value={variant}
        >
          <Radio value="error">Error</Radio>
          <Radio value="neutral">Neutral</Radio>
          <Radio value="success">Success</Radio>
          <Radio value="warning">Warning</Radio>
        </RadioGroup>
        <Box display="flex" flexWrap="wrap" gap="space40">
          <Button type="submit" variant="secondary">
            Add toast
          </Button>
          <Button
            disabled={!latest}
            onPress={() => {
              if (latest) {
                queue.close(latest);
              }
            }}
          >
            Dismiss latest
          </Button>
        </Box>
      </Box>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <ToastRegion i18nLabel="Notifications" queue={queue}>
          {({ toast }) => (
            <Toast
              i18nDismissLabel="Dismiss notification"
              i18nLabel={labels[toast.content.variant]}
              toast={toast}
              variant={toast.content.variant}
            >
              {toast.content.message}
            </Toast>
          )}
        </ToastRegion>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
