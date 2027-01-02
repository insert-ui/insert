import { FilePicker, FilePickerButton, Label } from "@insert-ui/react";
import { useId } from "react";

export default function SpanishProfile() {
  const id = useId();

  return (
    <div lang="es">
      <Label htmlFor={id}>Foto de perfil</Label>
      <FilePicker accept="image/*" i18nNoSelectionText="Ningún archivo seleccionado" id={id}>
        <FilePickerButton variant="secondary">Seleccione un archivo</FilePickerButton>
      </FilePicker>
    </div>
  );
}
