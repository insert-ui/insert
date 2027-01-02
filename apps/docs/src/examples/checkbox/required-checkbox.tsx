import { Checkbox } from "@insert-ui/react";

export default function RequiredCheckbox() {
  return (
    <Checkbox i18nRequiredLabel="(required)" name="delete" required value="delete">
      Confirm that you want to delete this message
    </Checkbox>
  );
}
