import { FilePicker, FilePickerButton, Label, Text } from "@insert-ui/react";
import { useId } from "react";

export default function ProfilePicture() {
  const id = useId();

  return (
    <>
      <Label htmlFor={id}>Profile picture</Label>
      <FilePicker
        accept="image/*"
        aria-describedby={id + "-help"}
        i18nNoSelectionText="No file uploaded"
        id={id}
        name="photo"
      >
        <FilePickerButton variant="secondary">Upload a file</FilePickerButton>
      </FilePicker>
      <Text as="p" color="colorTextWeak" id={id + "-help"} marginTop="space20">
        Please upload an image.
      </Text>
    </>
  );
}
