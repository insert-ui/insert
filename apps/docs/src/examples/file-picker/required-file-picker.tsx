import { FilePicker, FilePickerButton, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function Employment() {
  const id = useId();

  return (
    <>
      <Label htmlFor={id} required>
        Proof of employment
      </Label>
      <FilePicker
        aria-describedby={id + "-help"}
        i18nNoSelectionText="No file uploaded"
        id={id}
        required
      >
        <FilePickerButton variant="secondary">Upload a file</FilePickerButton>
      </FilePicker>
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Upload a W2, an I9 or your latest pay stub.
      </Text>
    </>
  );
}
