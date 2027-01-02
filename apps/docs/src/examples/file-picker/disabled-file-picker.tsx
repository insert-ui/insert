import { FilePicker, FilePickerButton, Label } from "@insert-ui/react";
import { useId } from "react";

export default function Receipt() {
  const id = useId();

  return (
    <>
      <Label disabled htmlFor={id}>
        Receipt to expense
      </Label>
      <FilePicker accept=".pdf" disabled i18nNoSelectionText="No file uploaded" id={id}>
        <FilePickerButton variant="secondary">Upload a file</FilePickerButton>
      </FilePicker>
    </>
  );
}
