import {
  Box,
  DialogTrigger,
  Popover,
  PopoverDialog,
  Button,
  Form,
  FormActions,
  FormControl,
  Heading,
  Label,
  Input,
  Select,
  Option,
} from "@insert-ui/react";
import { useRef, useId, useState } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";

const countries = [
  ["AD", "Andorra"],
  ["AE", "United Arab Emirates"],
  ["AF", "Afghanistan"],
  ["AG", "Antigua and Barbuda"],
  ["AI", "Anguilla"],
  ["AL", "Albania"],
  ["AM", "Armenia"],
  ["AO", "Angola"],
  ["AQ", "Antarctica"],
  ["AR", "Argentina"],
  ["AS", "American Samoa"],
  ["AT", "Austria"],
  ["BS", "Bahamas"],
  ["BH", "Bahrain"],
  ["BD", "Bangladesh"],
  ["BB", "Barbados"],
  ["BY", "Belarus"],
  ["BE", "Belgium"],
  ["BZ", "Belize"],
  ["BJ", "Benin"],
  ["BM", "Bermuda"],
  ["BT", "Bhutan"],
  ["BO", "Bolivia"],
  ["BW", "Botswana"],
  ["BR", "Brazil"],
  ["KH", "Cambodia"],
  ["CA", "Canada"],
] as const;

export default function Example() {
  const container = useRef<HTMLDivElement>(null);
  const title = useId();
  const number = useId();
  const location = useId();
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("AD");

  return (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40" ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <DialogTrigger>
          <Button>Open popover</Button>
          <Popover width="size40">
            <PopoverDialog aria-labelledby={title} i18nDismissLabel="Close phone editor">
              {({ close }) => (
                <Form
                  aria-labelledby={title}
                  onSubmit={(event) => {
                    event.preventDefault();
                    const data = new FormData(event.currentTarget);
                    setPhone(String(data.get("phone")));
                    setCountry(String(data.get("country")));
                    close();
                  }}
                >
                  <Heading as="h3" id={title} marginBottom="space0" variant="heading40">
                    Edit phone number
                  </Heading>
                  <FormControl>
                    <Label htmlFor={number}>Phone number</Label>
                    <Input autoFocus defaultValue={phone} id={number} name="phone" type="tel" />
                  </FormControl>
                  <FormControl>
                    <Label htmlFor={location}>Country</Label>
                    <Select defaultValue={country} id={location} name="country">
                      {countries.map(([code, label]) => (
                        <Option key={code} value={code}>
                          {label}
                        </Option>
                      ))}
                    </Select>
                  </FormControl>
                  <FormActions flexWrap="wrap">
                    <Button type="submit">Save</Button>
                    <Button slot="close" variant="secondary">
                      Cancel
                    </Button>
                  </FormActions>
                </Form>
              )}
            </PopoverDialog>
          </Popover>
        </DialogTrigger>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
