import {
  Box,
  Button,
  Callout,
  CalloutHeading,
  CalloutList,
  CalloutListItem,
  Form,
  FormActions,
  FormControl,
  FormControlTwoColumn,
  Heading,
  Label,
  Text,
} from "@insert-ui/react";
import { useId, useState } from "react";

export default function Validation() {
  const id = useId();
  const [errors, setErrors] = useState({ email: true, street: true, zip: true });

  return (
    <Form
      aria-labelledby={id}
      noValidate
      onReset={() => setErrors({ email: false, street: false, zip: false })}
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        setErrors({
          email: !!form.querySelector('[name="email"]:invalid'),
          street: !!form.querySelector('[name="street"]:invalid'),
          zip: !!form.querySelector('[name="zip"]:invalid'),
        });
        form.querySelector<HTMLInputElement>("input:invalid")?.focus();
      }}
    >
      <Heading as="h4" id={id} marginBottom="space0" variant="heading30">
        Settings
      </Heading>
      {(errors.street || errors.zip || errors.email) && (
        <Callout i18nLabel="Error" role="alert" variant="error">
          <CalloutHeading as="h5">Check these fields</CalloutHeading>
          <CalloutList as="ul">
            {errors.street && <CalloutListItem>Street address</CalloutListItem>}
            {errors.zip && <CalloutListItem>ZIP code</CalloutListItem>}
            {errors.email && <CalloutListItem>Email address</CalloutListItem>}
          </CalloutList>
        </Callout>
      )}
      <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
        <Label htmlFor={id + "-street"} required>
          Street address
        </Label>
        <Box
          aria-describedby={errors.street ? id + "-street-help" : undefined}
          aria-invalid={errors.street}
          as="input"
          id={id + "-street"}
          minWidth="size0"
          name="street"
          padding="space30"
          required
          type="text"
        />
        {errors.street && (
          <Text as="div" color="colorTextError" id={id + "-street-help"}>
            Enter a street address.
          </Text>
        )}
      </FormControl>
      <FormControlTwoColumn>
        <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
          <Label htmlFor={id + "-state"}>State</Label>
          <Box as="select" id={id + "-state"} minWidth="size0" name="state" padding="space30">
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
          </Box>
        </FormControl>
        <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
          <Label htmlFor={id + "-zip"} required>
            ZIP code
          </Label>
          <Box
            aria-describedby={errors.zip ? id + "-zip-help" : undefined}
            aria-invalid={errors.zip}
            as="input"
            id={id + "-zip"}
            minWidth="size0"
            name="zip"
            padding="space30"
            required
            type="text"
          />
          {errors.zip && (
            <Text as="div" color="colorTextError" id={id + "-zip-help"}>
              Enter a ZIP code.
            </Text>
          )}
        </FormControl>
      </FormControlTwoColumn>
      <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
        <Label htmlFor={id + "-email"} required>
          Email address
        </Label>
        <Box
          aria-describedby={errors.email ? id + "-email-help" : undefined}
          aria-invalid={errors.email}
          as="input"
          id={id + "-email"}
          minWidth="size0"
          name="email"
          padding="space30"
          required
          type="email"
        />
        {errors.email && (
          <Text as="div" color="colorTextError" id={id + "-email-help"}>
            Enter a valid email address.
          </Text>
        )}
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
