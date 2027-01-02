import { Box, FilePicker, FilePickerButton, Label, Text } from "@insert-ui/react";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "FilePicker" });

export const SpanishProfile = meta.story({
  render: () => (
    <div lang="es">
      <Label htmlFor="SpanishProfile">Foto de perfil</Label>
      <FilePicker
        accept="image/*"
        i18nNoSelectionText="Ningún archivo seleccionado"
        id="SpanishProfile"
      >
        <FilePickerButton variant="secondary">Seleccione un archivo</FilePickerButton>
      </FilePicker>
    </div>
  ),
});

export const Default = meta.story({
  render: () => (
    <>
      <Label htmlFor="Default">Proof of employment</Label>
      <FilePicker
        accept=".pdf"
        aria-describedby="Default-help"
        i18nNoSelectionText="No file uploaded"
        id="Default"
      >
        <FilePickerButton variant="secondary">Select file</FilePickerButton>
      </FilePicker>
      <Text as="p" color="colorTextWeak" id="Default-help" marginTop="space20">
        Only PDF files please
      </Text>
    </>
  ),
});

export const Required = meta.story({
  render: () => (
    <>
      <Label htmlFor="Required" required>
        Choose a profile picture
      </Label>
      <FilePicker accept="image/*" i18nNoSelectionText="No file uploaded" id="Required" required>
        <FilePickerButton variant="secondary">Select file</FilePickerButton>
      </FilePicker>
    </>
  ),
});

export const Disabled = meta.story({
  render: () => (
    <>
      <Label disabled htmlFor="Disabled">
        Attach your receipt
      </Label>
      <FilePicker disabled i18nNoSelectionText="No file uploaded" id="Disabled">
        <FilePickerButton variant="secondary">Select file</FilePickerButton>
      </FilePicker>
    </>
  ),
});

export const ContainedWidth = meta.story({
  render: () => (
    <Box maxWidth="size40">
      <Label htmlFor="picture">Profile picture</Label>
      <FilePicker i18nNoSelectionText="No file uploaded" id="picture">
        <FilePickerButton variant="secondary">Select file with a long name</FilePickerButton>
      </FilePicker>
    </Box>
  ),
});

function Selection() {
  const [selection, setSelection] = useState("");

  return (
    <>
      <Label htmlFor="photos">Profile picture</Label>
      <FilePicker
        aria-describedby="status"
        i18nNoSelectionText="No file uploaded"
        id="photos"
        multiple
        name="photos"
        onChange={(event) =>
          setSelection(Array.from(event.currentTarget.files ?? [], (file) => file.name).join(", "))
        }
      >
        <FilePickerButton variant="secondary">Select files</FilePickerButton>
      </FilePicker>
      <Text as="p" id="status" role="status">
        {selection ? "Ready to upload " + selection : "Select files to see the selection."}
      </Text>
    </>
  );
}

export const OnChange = meta.story({ render: () => <Selection /> });

export const Customized = meta.story({
  render: () => (
    <>
      <Label htmlFor="song">What’s your favorite song?</Label>
      <FilePicker
        accept="audio/*"
        aria-describedby="audio-help"
        i18nNoSelectionText="No file uploaded"
        {...{ '& [data-paste-element="SONG_TEXT"]': { marginInlineStart: "space10" } }}
        element="SONG"
        fontFamily="fontFamilyCode"
        id="song"
      >
        <FilePickerButton
          backgroundColor="colorBackgroundBrandHighlightWeakest"
          variant="secondary"
        >
          Select file
        </FilePickerButton>
      </FilePicker>
      <Text as="p" id="audio-help" marginTop="space20">
        Upload an audio file
      </Text>
    </>
  ),
});
