import {
  Box,
  Button,
  ExampleText,
  Form,
  FormActions,
  FormControl,
  FormSection,
  FormSectionDescription,
  FormSectionHeading,
  Heading,
  Icon,
  InputBox,
  Label,
  Paragraph,
  Separator,
  Text,
} from "@insert-ui/react";
import IconSearch from "@tabler/icons-react/icons/IconSearch";
import { useId } from "react";

export default function Sections() {
  const id = useId();

  return (
    <Form aria-labelledby={id} onSubmit={(event) => event.preventDefault()}>
      <Heading as="h4" id={id} marginBottom="space0" variant="heading30">
        Create alarm
      </Heading>
      <Paragraph marginBottom="space0">
        Get alerts about important events in your account.
      </Paragraph>
      <FormSection>
        <FormSectionHeading>Step 1</FormSectionHeading>
        <FormSectionDescription>
          Name the alarm and select an error code. Use the historical trend graph for reference.
        </FormSectionDescription>
        <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
          <Label htmlFor={id + "-alarm"}>Alarm name</Label>
          <Box
            aria-describedby={id + "-alarm-help"}
            as="input"
            id={id + "-alarm"}
            minWidth="size0"
            name="alarm"
            padding="space30"
            type="text"
          />
          <Text as="div" id={id + "-alarm-help"}>
            Choose a name that describes the alarm. For example,{" "}
            <ExampleText>Webhook failures</ExampleText>.
          </Text>
        </FormControl>
        <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
          <Label htmlFor={id + "-code"}>Select error code</Label>
          <InputBox insertAfter={<Icon decorative icon={IconSearch} />}>
            <Box
              as="input"
              background="none"
              border="none"
              color="colorText"
              defaultValue="11200 - HTTP retrieval failure"
              flex="1"
              id={id + "-code"}
              minWidth="size0"
              name="code"
              padding="space30"
              type="search"
            />
          </InputBox>
        </FormControl>
      </FormSection>
      <Separator orientation="horizontal" />
      <FormSection>
        <FormSectionHeading>Step 2</FormSectionHeading>
        <FormSectionDescription>Choose when to activate the alarm.</FormSectionDescription>
        <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
          <Label htmlFor={id + "-errors"}>Number of errors</Label>
          <Box
            as="input"
            defaultValue="20"
            id={id + "-errors"}
            minWidth="size0"
            name="errors"
            padding="space30"
            type="number"
          />
        </FormControl>
        <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
          <Label htmlFor={id + "-period"}>Time period</Label>
          <Box as="select" id={id + "-period"} minWidth="size0" name="period" padding="space30">
            <option value="minute">Every minute</option>
            <option value="hour">Every hour</option>
            <option value="day">Every day</option>
          </Box>
        </FormControl>
      </FormSection>
      <FormActions>
        <Button type="submit" variant="primary">
          Save
        </Button>
        <Button type="reset" variant="secondary">
          Cancel
        </Button>
      </FormActions>
    </Form>
  );
}
