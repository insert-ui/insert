import { Alert, type AlertProps, Box, Button, Stack, Truncate } from "@insert-ui/react";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Alert" });

const address = "http://www.extremelylongurlthatmightbreakthelayout.com";

function Examples({ variant }: Pick<AlertProps, "variant">) {
  const [visible, setVisible] = useState(true);

  const labels = {
    i18nErrorLabel: "Error",
    i18nNeutralLabel: "Information",
    i18nWarningLabel: "Warning",
    variant,
  };

  return (
    <Stack gap="space40" orientation="vertical">
      <Alert {...labels}>The service is offline.</Alert>
      {visible ? (
        <Alert {...labels} i18nDismissLabel="Dismiss notice" onDismiss={() => setVisible(false)}>
          <strong>Service interruption.</strong> We are investigating a network failure.
        </Alert>
      ) : (
        <Button onPress={() => setVisible(true)}>Show notice</Button>
      )}
      <Box maxWidth="size50">
        <Alert {...labels}>
          Messages may take longer to arrive while we restore service. Follow updates on our status
          page.
          <Truncate title={address}>{address}</Truncate>
        </Alert>
      </Box>
    </Stack>
  );
}

export const Neutral = meta.story({ render: () => <Examples variant="neutral" /> });

export const Warning = meta.story({ render: () => <Examples variant="warning" /> });

export const Error = meta.story({ render: () => <Examples variant="error" /> });

export const CustomAlert = meta.story({
  render: () => (
    <Stack gap="space30" orientation="vertical">
      <Alert
        borderWidth="borderWidth40"
        i18nNeutralLabel="Information"
        padding={["space30", "space70"]}
        variant="neutral"
      >
        Maintenance is complete.
      </Alert>
      <Alert backgroundColor="colorBackgroundBody" i18nWarningLabel="Warning" variant="warning">
        Your card expires soon.
      </Alert>
      <Alert borderRadius="borderRadius0" i18nErrorLabel="Error" role="status" variant="error">
        We could not renew your plan.
      </Alert>
    </Stack>
  ),
});

function Translations() {
  const [closed, setClosed] = useState<Array<string>>([]);

  const labels = {
    i18nErrorLabel: "Erreur",
    i18nNeutralLabel: "Information",
    i18nWarningLabel: "Avertissement",
  };

  return (
    <Stack gap="space30" lang="fr" orientation="vertical">
      {(["error", "warning", "neutral"] as const).map((variant) =>
        closed.includes(variant) ? null : (
          <Alert
            {...labels}
            i18nDismissLabel="Fermer l’alerte"
            key={variant}
            onDismiss={() => setClosed([...closed, variant])}
            variant={variant}
          >
            {
              {
                error: "C’est une alerte d’erreur.",
                neutral: "C’est une alerte neutre.",
                warning: "C’est une alerte d’avertissement.",
              }[variant]
            }
          </Alert>
        ),
      )}
    </Stack>
  );
}

export const Internationalization = meta.story({ render: () => <Translations /> });
