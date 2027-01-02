import { DialogTrigger } from "react-aria-components/Dialog";
import {
  Box,
  Button,
  Icon,
  Paragraph,
  SideModal,
  SideModalBody,
  SideModalHeader,
  SideModalHeading,
} from "@insert-ui/react";
import IconPlus from "@tabler/icons-react/icons/IconPlus";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

function Preview() {
  return (
    <SideModal aria-label="Basic Side Modal">
      <SideModalHeader i18nDismissLabel="Close dialog">
        <SideModalHeading>Heading</SideModalHeading>
      </SideModalHeader>
      <SideModalBody>
        <Paragraph>
          A modal opens above the main content. Finish the task in the dialog before you return to
          the page.
        </Paragraph>
        <Paragraph>
          Choose content that fits the task. Use paragraphs to explain a record or form inputs to
          let someone edit it.
        </Paragraph>
      </SideModalBody>
    </SideModal>
  );
}

export default function Triggers() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space70" ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <DialogTrigger>
          <Button variant="primary">Open dialog</Button>
          <Preview />
        </DialogTrigger>
        <DialogTrigger>
          <Button size="icon_small" variant="secondary_icon">
            <Icon icon={IconPlus} title="Open side modal" />
          </Button>
          <Preview />
        </DialogTrigger>
        <DialogTrigger>
          <Button size="reset" variant="reset">
            Open dialog
          </Button>
          <Preview />
        </DialogTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
