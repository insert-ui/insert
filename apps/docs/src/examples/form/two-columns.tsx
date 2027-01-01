import {
  Box,
  Button,
  Form,
  FormActions,
  FormControl,
  FormControlTwoColumn,
  Heading,
  Label,
  Paragraph,
} from "@insert-ui/react";
import { useId } from "react";

export default function TwoColumns() {
  const id = useId();

  return (
    <Form aria-labelledby={id} onSubmit={(event) => event.preventDefault()}>
      <Heading as="h4" id={id} marginBottom="space0" variant="heading30">
        Custom date/time range
      </Heading>
      <Paragraph marginBottom="space0">
        All dates and times are in UTC. You can view up to 7 days of usage data.
      </Paragraph>
      <FormControlTwoColumn>
        <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
          <Label htmlFor={id + "-start-date"}>Start date</Label>
          <Box
            as="input"
            id={id + "-start-date"}
            minWidth="size0"
            name="start-date"
            padding="space30"
            type="date"
          />
        </FormControl>
        <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
          <Label htmlFor={id + "-end-date"}>End date</Label>
          <Box
            as="input"
            id={id + "-end-date"}
            minWidth="size0"
            name="end-date"
            padding="space30"
            type="date"
          />
        </FormControl>
      </FormControlTwoColumn>
      <FormControlTwoColumn>
        <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
          <Label htmlFor={id + "-start-time"}>Start time</Label>
          <Box
            as="input"
            id={id + "-start-time"}
            minWidth="size0"
            name="start-time"
            padding="space30"
            type="time"
          />
        </FormControl>
        <FormControl display="grid" gridTemplateColumns="minmax(0, 1fr)">
          <Label htmlFor={id + "-end-time"}>End time</Label>
          <Box
            as="input"
            id={id + "-end-time"}
            minWidth="size0"
            name="end-time"
            padding="space30"
            type="time"
          />
        </FormControl>
      </FormControlTwoColumn>
      <FormActions>
        <Button type="submit" variant="primary">
          Apply
        </Button>
      </FormActions>
    </Form>
  );
}
