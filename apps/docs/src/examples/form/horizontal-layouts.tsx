import {
  Box,
  Button,
  Form,
  FormActions,
  FormControl,
  Heading,
  Label,
  Paragraph,
} from "@insert-ui/react";
import { useId } from "react";

export default function HorizontalLayouts() {
  const id = useId();

  return (
    <Form aria-labelledby={id} onSubmit={(event) => event.preventDefault()}>
      <Heading as="h4" id={id} marginBottom="space0" variant="heading30">
        Choose network access profile
      </Heading>
      <Paragraph marginBottom="space0">
        The profile sets which networks your SIMs can use and how you pay.
      </Paragraph>
      <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
        <Box as="fieldset" border="none" margin="space0" minWidth="size0" padding="space0">
          <Label as="legend">Select number type</Label>
          <Box display="flex" flexWrap="wrap" gap="space40">
            <Box alignItems="center" display="flex" gap="space20">
              <input
                defaultChecked
                id={id + "-local"}
                name="number-type"
                type="checkbox"
                value="local"
              />
              <Label htmlFor={id + "-local"} marginBottom="space0">
                Local
              </Label>
            </Box>
            <Box alignItems="center" display="flex" gap="space20">
              <input id={id + "-mobile"} name="number-type" type="checkbox" value="mobile" />
              <Label htmlFor={id + "-mobile"} marginBottom="space0">
                Mobile
              </Label>
            </Box>
            <Box alignItems="center" display="flex" gap="space20">
              <input id={id + "-toll-free"} name="number-type" type="checkbox" value="toll-free" />
              <Label htmlFor={id + "-toll-free"} marginBottom="space0">
                Toll-free
              </Label>
            </Box>
          </Box>
        </Box>
      </FormControl>
      <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
        <Box as="fieldset" border="none" margin="space0" minWidth="size0" padding="space0">
          <Label as="legend">Select payment method</Label>
          <Box display="flex" flexWrap="wrap" gap="space40">
            <Box alignItems="center" display="flex" gap="space20">
              <input id={id + "-cc"} name="payment-method" type="radio" value="cc" />
              <Label htmlFor={id + "-cc"} marginBottom="space0">
                Credit card
              </Label>
            </Box>
            <Box alignItems="center" display="flex" gap="space20">
              <input id={id + "-pp"} name="payment-method" type="radio" value="pp" />
              <Label htmlFor={id + "-pp"} marginBottom="space0">
                PayPal
              </Label>
            </Box>
            <Box alignItems="center" display="flex" gap="space20">
              <input id={id + "-dd"} name="payment-method" type="radio" value="dd" />
              <Label htmlFor={id + "-dd"} marginBottom="space0">
                Direct deposit
              </Label>
            </Box>
          </Box>
        </Box>
      </FormControl>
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
