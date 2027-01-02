import {
  Box,
  DialogTrigger,
  Popover,
  PopoverDialog,
  Button,
  ButtonGroup,
  Heading,
  Paragraph,
  Form,
  Label,
} from "@insert-ui/react";
import { useRef, useId, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

export default function Example() {
  const container = useRef<HTMLDivElement>(null);
  const title = useId();
  const [saved, setSaved] = useState<Array<FormDataEntryValue>>([]);

  return (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40" ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <DialogTrigger>
          <Button>Open popover</Button>
          <Popover>
            <PopoverDialog aria-labelledby={title} i18nDismissLabel="Close permissions">
              {({ close }) => (
                <Form
                  onSubmit={(event) => {
                    event.preventDefault();
                    setSaved(new FormData(event.currentTarget).getAll("permission"));
                    close();
                  }}
                >
                  <Heading as="h3" id={title} variant="heading30">
                    Update API key permissions
                  </Heading>
                  <Paragraph>It is important to update your permissions.</Paragraph>
                  <Box as="fieldset" border="none" margin="space0" padding="space0">
                    <Label as="legend">API key permissions</Label>
                    {["Full access", "Restricted access"].map((permission) => (
                      <Box as="label" display="flex" gap="space30" key={permission}>
                        <input
                          defaultChecked={saved.includes(permission)}
                          name="permission"
                          type="checkbox"
                          value={permission}
                        />
                        {permission}
                      </Box>
                    ))}
                  </Box>
                  <ButtonGroup>
                    <Button autoFocus type="submit">
                      Save
                    </Button>
                    <Button slot="close" variant="secondary">
                      Cancel
                    </Button>
                  </ButtonGroup>
                </Form>
              )}
            </PopoverDialog>
          </Popover>
        </DialogTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
