import {
  Box,
  Button,
  Form,
  FormActions,
  FormControl,
  Heading,
  Label,
  Radio,
  RadioGroup,
} from "@insert-ui/react";
import { useId } from "react";

export default function FixedWidth() {
  const id = useId();

  return (
    <Form aria-labelledby={id} maxWidth="size30" onSubmit={(event) => event.preventDefault()}>
      <Heading as="h4" id={id} marginBottom="space0" variant="heading30">
        Create new address (fixed width)
      </Heading>
      <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
        <Label htmlFor={id + "-address-type"}>Address type</Label>
        <Box
          as="select"
          id={id + "-address-type"}
          minWidth="size0"
          name="address-type"
          padding="space30"
        >
          <option value="1">Option 1</option>
          <option value="2">Option 2</option>
        </Box>
      </FormControl>
      <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
        <Label htmlFor={id + "-friendly-name"}>Friendly name</Label>
        <Box
          as="input"
          id={id + "-friendly-name"}
          minWidth="size0"
          name="friendly-name"
          padding="space30"
          placeholder="Add friendly name"
          type="text"
        />
      </FormControl>
      <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
        <RadioGroup legend="Address implementation" name="address-implementation">
          <Radio
            helpText="Supports inbound and outbound SMS and attachments."
            value="conversations"
          >
            Conversations
          </Radio>
          <Radio helpText="Supports inbound SMS." value="legacy">
            Legacy
          </Radio>
        </RadioGroup>
      </FormControl>
      <FormActions>
        <Button type="submit" variant="primary">
          Submit
        </Button>
        <Button type="reset" variant="secondary">
          Cancel
        </Button>
      </FormActions>
    </Form>
  );
}
