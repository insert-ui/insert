import {
  Box,
  Button,
  Form,
  FormActions,
  FormControl,
  FormControlTwoColumn,
  FormSection,
  FormSectionDescription,
  FormSectionHeading,
  Label,
  Heading,
  Paragraph,
  Separator,
  Text,
  InputBox,
  Icon,
} from "@insert-ui/react";
import IconInfoCircle from "@tabler/icons-react/icons/IconInfoCircle";
import { useId } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Form" });

export const Contact = meta.story({
  render: () => (
    <Form aria-label="Contact" maxWidth="size60" onSubmit={(event) => event.preventDefault()}>
      <FormSection>
        <FormSectionHeading>Name</FormSectionHeading>
        <FormSectionDescription>Use the name on your account.</FormSectionDescription>
        <FormControlTwoColumn>
          <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
            <Label htmlFor="first" required>
              First name
            </Label>
            <Box as="input" id="first" name="first" required />
          </FormControl>
          <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
            <Label htmlFor="last">Last name</Label>
            <Box as="input" id="last" name="last" />
          </FormControl>
        </FormControlTwoColumn>
      </FormSection>
      <FormSection disabled>
        <FormSectionHeading variant="heading30">Account</FormSectionHeading>
        <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
          <Label disabled htmlFor="email">
            Email
          </Label>
          <Box as="input" defaultValue="name@example.org" id="email" name="email" type="email" />
        </FormControl>
      </FormSection>
      <FormActions>
        <Button type="submit" variant="primary">
          Save
        </Button>
        <Button type="reset" variant="secondary">
          Reset
        </Button>
      </FormActions>
    </Form>
  ),
});

export const LegendSizes = meta.story({
  render: () => (
    <Form aria-label="Profile" rowGap="space40">
      {(
        ["heading10", "heading20", "heading30", "heading40", "heading50", "heading60"] as const
      ).map((variant) => (
        <FormSection key={variant}>
          <FormSectionHeading variant={variant}>Contact ({variant})</FormSectionHeading>
          <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
            <Label htmlFor={variant}>Email</Label>
            <input id={variant} name={variant} type="email" />
          </FormControl>
        </FormSection>
      ))}
    </Form>
  ),
});

function AddressField({ custom, label, name }: { custom: boolean; label: string; name: string }) {
  const id = useId();

  return (
    <FormControl
      display="grid"
      gridTemplateColumns="minmax(0, 1fr)"
      padding={custom ? "space40" : "space0"}
    >
      <Label htmlFor={id}>{label}</Label>
      <Box as="input" id={id} minWidth="size0" name={name} />
    </FormControl>
  );
}

function ShippingAddress({ custom = false }: { custom?: boolean }) {
  const id = useId();

  return (
    <FormSection
      borderColor="colorBorder"
      borderStyle={custom ? "solid" : "none"}
      borderWidth={custom ? "borderWidth10" : "borderWidth0"}
    >
      <FormSectionHeading
        backgroundColor={custom ? "colorBackgroundErrorWeakest" : undefined}
        fontSize={custom ? { md: "fontSize60" } : undefined}
        fontWeight={custom ? "fontWeightBold" : undefined}
      >
        Shipping address
      </FormSectionHeading>
      <FormControlTwoColumn columnGap={custom ? "space20" : "space50"}>
        <AddressField custom={custom} label="First name" name="first" />
        <AddressField custom={custom} label="Last name" name="last" />
      </FormControlTwoColumn>
      <AddressField custom={custom} label="Address" name="address" />
      <AddressField custom={custom} label="Apartment, suite, etc. (optional)" name="unit" />
      <AddressField custom={custom} label="City" name="city" />
      <FormControl padding={custom ? "space40" : "space0"}>
        <Label htmlFor={id}>Country</Label>
        <input id={id} list={id + "-countries"} name="country" placeholder="Select a country" />
        <datalist id={id + "-countries"}>
          {[
            "Bangladesh",
            "Brazil",
            "China",
            "Ethiopia",
            "India",
            "Indonesia",
            "Japan",
            "Mexico",
            "Nigeria",
            "Pakistan",
            "Philippines",
            "United States",
          ].map((country) => (
            <option key={country} value={country} />
          ))}
        </datalist>
      </FormControl>
      <FormControlTwoColumn columnGap={custom ? "space20" : "space50"}>
        <FormControl padding={custom ? "space40" : "space0"}>
          <Label htmlFor={id + "-state"}>State</Label>
          <select id={id + "-state"} name="state">
            <option value="AK">Alaska</option>
            <option value="AL">Alabama</option>
            <option value="AZ">Arizona</option>
            <option value="CA">California</option>
            <option value="CO">Colorado</option>
            <option value="CT">Connecticut</option>
            <option value="ID">Idaho</option>
            <option value="IL">Illinois</option>
            <option value="IN">Indiana</option>
            <option value="KS">Kansas</option>
            <option value="KY">Kentucky</option>
            <option value="LA">Louisiana</option>
            <option value="MN">Minnesota</option>
            <option value="MO">Missouri</option>
            <option value="MS">Mississippi</option>
            <option value="MT">Montana</option>
          </select>
        </FormControl>
        <AddressField custom={custom} label="ZIP code" name="zip" />
      </FormControlTwoColumn>
    </FormSection>
  );
}

function ProfileSettings({ fixed = false }: { fixed?: boolean }) {
  const id = useId();

  return (
    <Form
      aria-labelledby={id}
      maxWidth={fixed ? "size30" : undefined}
      onSubmit={(event) => event.preventDefault()}
    >
      <Heading as="h2" id={id} marginBottom="space0" variant="heading20">
        Profile settings
      </Heading>
      <Paragraph marginBottom="space0">Add information to your profile.</Paragraph>
      <FormSection>
        <FormSectionHeading>Contact information</FormSectionHeading>
        <FormSectionDescription>Enter your contact details.</FormSectionDescription>
        <FormControl>
          <Label htmlFor={id + "-phone"}>Phone number</Label>
          <InputBox insertAfter={<Icon decorative icon={IconInfoCircle} />}>
            <Box
              as="input"
              background="none"
              border="none"
              color="colorText"
              flex="1"
              id={id + "-phone"}
              minWidth="size0"
              name="phone"
              padding="space30"
              type="tel"
            />
          </InputBox>
        </FormControl>
        <FormControl>
          <Label htmlFor={id + "-email"}>Email address</Label>
          <input id={id + "-email"} name="email" type="email" />
        </FormControl>
        {!fixed && (
          <FormControl>
            <Label htmlFor={id + "-components"}>Choose components</Label>
            <select
              aria-describedby={id + "-help"}
              defaultValue={["Anchor", "Button"]}
              id={id + "-components"}
              multiple
              name="components"
            >
              {[
                "Alert",
                "Anchor",
                "Button",
                "Card",
                "Heading",
                "List",
                "Modal",
                "Paragraph",
                "Popover",
                "Tooltip",
              ].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
            <Text as="div" id={id + "-help"}>
              Use these components to build your product interface.
            </Text>
          </FormControl>
        )}
      </FormSection>
      <Separator orientation="horizontal" />
      <ShippingAddress />
      {fixed && (
        <FormControl>
          <fieldset>
            <Label as="legend">Select payment method</Label>
            {["Credit card", "PayPal", "Direct deposit"].map((method) => (
              <Box alignItems="center" display="flex" gap="space20" key={method}>
                <input
                  id={id + method.replaceAll(" ", "-")}
                  name="payment"
                  type="radio"
                  value={method}
                />
                <Label htmlFor={id + method.replaceAll(" ", "-")} marginBottom="space0">
                  {method}
                </Label>
              </Box>
            ))}
          </fieldset>
        </FormControl>
      )}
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

export const Profile = meta.story({ render: () => <ProfileSettings /> });

export const FixedWidth = meta.story({ render: () => <ProfileSettings fixed /> });

export const Customized = meta.story({
  render: () => (
    <Form
      aria-label="Customized form"
      onSubmit={(event) => event.preventDefault()}
      rowGap="space20"
    >
      <ShippingAddress custom />
      <FormActions justifyContent="center">
        <Button type="submit" variant="primary">
          Save
        </Button>
        <Button type="reset" variant="secondary">
          Cancel
        </Button>
      </FormActions>
    </Form>
  ),
});
