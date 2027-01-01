import { Box, Form, FormControl, FormSection, FormSectionHeading, Label } from "@insert-ui/react";
import { useId } from "react";

export default function PersonalInformation() {
  const id = useId();

  return (
    <Form
      aria-label="Personal information"
      maxWidth="size30"
      onSubmit={(event) => event.preventDefault()}
    >
      <FormSection>
        <FormSectionHeading variant="heading30">Personal information</FormSectionHeading>
        <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
          <Label htmlFor={id + "-first"}>First name</Label>
          <Box
            as="input"
            id={id + "-first"}
            minWidth="size0"
            name="first"
            padding="space30"
            type="text"
          />
        </FormControl>
        <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
          <Label htmlFor={id + "-last"}>Last name</Label>
          <Box
            as="input"
            id={id + "-last"}
            minWidth="size0"
            name="last"
            padding="space30"
            type="text"
          />
        </FormControl>
      </FormSection>
    </Form>
  );
}
