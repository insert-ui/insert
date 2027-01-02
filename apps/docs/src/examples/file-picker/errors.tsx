import { FilePicker, FilePickerButton, Label, Text, Icon } from "@insert-ui/react";
import IconAlertCircle from "@tabler/icons-react/icons/IconAlertCircle";
import { useId } from "react";

export default function InvalidFormat() {
  const id = useId();

  return (
    <>
      <Label htmlFor={id}>Profile picture</Label>
      <FilePicker
        accept="image/*"
        aria-describedby={id + "-help"}
        aria-invalid="true"
        i18nNoSelectionText="No file uploaded"
        id={id}
      >
        <FilePickerButton variant="secondary">Upload a file</FilePickerButton>
      </FilePicker>
      <Text as="p" color="colorTextError" id={id + "-help"} marginTop="space20">
        <Icon decorative icon={IconAlertCircle} size="sizeIcon20" /> This file is not an accepted
        format. You can upload .png and .jpeg file formats.
      </Text>
    </>
  );
}
