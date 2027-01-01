import { Button, FormActions } from "@insert-ui/react";

export default function FormActionsExample() {
  return (
    <FormActions>
      <Button type="submit" variant="primary">
        Submit
      </Button>
      <Button type="reset" variant="secondary">
        Cancel
      </Button>
    </FormActions>
  );
}
