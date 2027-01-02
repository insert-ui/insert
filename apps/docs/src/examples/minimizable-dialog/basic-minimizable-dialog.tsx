import IconMessageCircle from "@tabler/icons-react/icons/IconMessageCircle";
import { useId } from "react";
import {
  MinimizableDialog,
  MinimizableDialogButton,
  MinimizableDialogContainer,
  MinimizableDialogHeader,
  MinimizableDialogContent,
  Box,
  Heading,
  Input,
  Label,
  TextArea,
  Paragraph,
  Button,
  Icon,
} from "@insert-ui/react";

export default function Example() {
  const id = useId();

  return (
    <Box>
      <MinimizableDialogContainer>
        <MinimizableDialogButton aria-label="Chat" size="circle" variant="primary">
          <Icon decorative icon={IconMessageCircle} />
        </MinimizableDialogButton>
        <MinimizableDialog aria-label="Live chat">
          <MinimizableDialogHeader i18nDismissLabel="Close" i18nMinimizeLabel="Minimize">
            Live chat
          </MinimizableDialogHeader>
          <MinimizableDialogContent>
            <Box padding="space70">
              <Heading as="div" variant="heading30">
                Hi there!
              </Heading>
              <Paragraph>We’re here to help. Please give us some info to get started.</Paragraph>
              <Box display="flex" flexDirection="column" rowGap="space60">
                <Box>
                  <Label htmlFor={id + "-name-input"}>Name</Label>
                  <Input id={id + "-name-input"} type="text" />
                </Box>
                <Box>
                  <Label htmlFor={id + "-email-input"}>Email address</Label>
                  <Input id={id + "-email-input"} type="email" />
                </Box>
                <Box>
                  <Label htmlFor={id + "-question-textarea"}>How can we help you?</Label>
                  <TextArea id={id + "-question-textarea"} />
                </Box>
              </Box>
              <Box marginTop="space190">
                <Button variant="primary">Start chat</Button>
              </Box>
            </Box>
          </MinimizableDialogContent>
        </MinimizableDialog>
      </MinimizableDialogContainer>
    </Box>
  );
}
