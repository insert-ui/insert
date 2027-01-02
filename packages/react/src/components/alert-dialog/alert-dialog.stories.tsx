import { AlertDialog, Box, Button, HelpText, Input, Label } from "@insert-ui/react";
import { useId, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { DialogTrigger } from "react-aria-components/Dialog";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Alert Dialog" });

function Example({
  custom = false,
  destructive = false,
}: {
  custom?: boolean;
  destructive?: boolean;
}) {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);

  return (
    <Box ref={setContainer}>
      {container && (
        <UNSAFE_PortalProvider getContainer={() => container}>
          <DialogTrigger defaultOpen>
            <Button variant={destructive ? "destructive" : "primary"}>
              {destructive ? "Delete user data" : "Open alert dialog"}
            </Button>
            <AlertDialog
              borderRadius={custom ? "borderRadius0" : undefined}
              destructive={destructive}
              heading={destructive ? "Delete data" : "Submit application"}
              i18nConfirmLabel={destructive ? "Delete" : "Submit"}
              i18nDismissLabel="Cancel"
              onConfirm={(close) => close()}
            >
              {destructive
                ? "Are you sure you want to delete this data? This action cannot be undone."
                : "Are you sure you want to submit this application? No information can be changed after submitting."}
            </AlertDialog>
          </DialogTrigger>
        </UNSAFE_PortalProvider>
      )}
    </Box>
  );
}

function DeleteBundle() {
  const [container, setContainer] = useState<HTMLDivElement | null>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState(false);
  const id = useId();
  const bundle = "Toyota TCB Automobile (Gevelsberg)";

  return (
    <Box ref={setContainer}>
      {container && (
        <UNSAFE_PortalProvider getContainer={() => container}>
          <DialogTrigger
            defaultOpen
            onOpenChange={() => {
              setError(false);
              setName("");
            }}
          >
            <Button variant="destructive">Delete object</Button>
            <AlertDialog
              destructive
              heading="Delete regulatory bundle"
              i18nConfirmLabel="Delete"
              i18nDismissLabel="Cancel"
              isConfirmDisabled={!name}
              onConfirm={(close) => {
                if (name === bundle) {
                  close();
                } else {
                  setError(true);
                }
              }}
            >
              You are about to delete “{bundle}” and all its data immediately. You cannot undo this
              action.
              <Box marginTop="space50">
                <Label htmlFor={id} i18nRequiredLabel="Required" required>
                  Regulatory bundle name
                </Label>
                <Input
                  aria-describedby={id + "-help"}
                  hasError={error}
                  id={id}
                  onChange={(event) => setName(event.currentTarget.value)}
                  required
                  value={name}
                />
                <HelpText id={id + "-help"} variant={error ? "error" : "default"}>
                  {error
                    ? "The name does not match. Try again."
                    : "Enter the bundle name to confirm deletion."}
                </HelpText>
              </Box>
            </AlertDialog>
          </DialogTrigger>
        </UNSAFE_PortalProvider>
      )}
    </Box>
  );
}

export const Default = meta.story({ render: () => <Example /> });

export const Destructive = meta.story({ render: () => <Example destructive /> });

export const DisabledConfirmation = meta.story({ render: () => <DeleteBundle /> });

export const Customization = meta.story({ render: () => <Example custom /> });

export const CustomDestructive = meta.story({ render: () => <Example custom destructive /> });
