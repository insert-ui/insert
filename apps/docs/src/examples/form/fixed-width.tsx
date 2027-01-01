import {
  Box,
  Button,
  Form,
  FormActions,
  FormControl,
  Heading,
  Label,
  Text,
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
        <Box as="fieldset" border="none" margin="space0" minWidth="size0" padding="space0">
          <Label as="legend">Address implementation</Label>
          <Box display="flex" flexDirection="column" flexWrap="wrap" gap="space40">
            <Box>
              <Box alignItems="center" display="flex" gap="space20">
                <input
                  aria-describedby={id + "-conversations-help"}
                  id={id + "-conversations"}
                  name="address-implementation"
                  type="radio"
                  value="conversations"
                />
                <Label htmlFor={id + "-conversations"} marginBottom="space0">
                  Conversations
                </Label>
              </Box>
              <Text as="div" color="colorTextWeak" id={id + "-conversations-help"}>
                Supports inbound and outbound SMS and attachments.
              </Text>
            </Box>
            <Box>
              <Box alignItems="center" display="flex" gap="space20">
                <input
                  aria-describedby={id + "-legacy-help"}
                  id={id + "-legacy"}
                  name="address-implementation"
                  type="radio"
                  value="legacy"
                />
                <Label htmlFor={id + "-legacy"} marginBottom="space0">
                  Legacy
                </Label>
              </Box>
              <Text as="div" color="colorTextWeak" id={id + "-legacy-help"}>
                Supports inbound SMS.
              </Text>
            </Box>
          </Box>
        </Box>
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
