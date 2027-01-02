import {
  FileUploader,
  FileUploaderLabel,
  FileUploaderHelpText,
  FileUploaderDropzone,
  FileUploaderDropzoneText,
  FileUploaderItemsList,
  FileUploaderItem,
  FileUploaderItemTitle,
  FileUploaderItemDescription,
  FileUploaderErrorText,
  Icon,
} from "@insert-ui/react";
import IconDownload from "@tabler/icons-react/icons/IconDownload";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "FileUploader" });

function Attachments({ disabled = false, invalid = false, required = false }) {
  const [files, setFiles] = useState(
    invalid ? ["Foto.png", "Documento.pdf", "Imagen.png"] : ["Foto.png"],
  );

  const failed = files.includes("Imagen.png");

  return (
    <div lang="es">
      <FileUploader disabled={disabled} name="files" required={required}>
        <FileUploaderLabel>Archivos</FileUploaderLabel>
        <FileUploaderHelpText>Imágenes o PDF de hasta 50 MB.</FileUploaderHelpText>
        <FileUploaderDropzone
          acceptedMimeTypes={["image/*", "application/pdf"]}
          aria-invalid={failed}
          multiple
        >
          <FileUploaderDropzoneText>Seleccionar archivos</FileUploaderDropzoneText>
        </FileUploaderDropzone>
        {failed && <FileUploaderErrorText>No se pudo subir un archivo.</FileUploaderErrorText>}
        <FileUploaderItemsList>
          {files.map((name) => (
            <FileUploaderItem
              fileIcon={<Icon decorative icon={IconDownload} />}
              i18nButtonText={"Quitar " + name}
              key={name}
              onButtonClick={() => setFiles(files.filter((file) => file !== name))}
              {...(name === "Imagen.png"
                ? { i18nErrorText: "Error de carga", variant: "error" }
                : name === "Documento.pdf"
                  ? { i18nLoadingText: "Carga en curso", variant: "loading" }
                  : {})}
            >
              <FileUploaderItemTitle>{name}</FileUploaderItemTitle>
              <FileUploaderItemDescription>
                {name === "Imagen.png"
                  ? "El archivo supera los 50 MB."
                  : name === "Documento.pdf"
                    ? "Subiendo…"
                    : "9,2 MB"}
              </FileUploaderItemDescription>
            </FileUploaderItem>
          ))}
        </FileUploaderItemsList>
      </FileUploader>
    </div>
  );
}

export const Default = meta.story({ render: () => <Attachments /> });

export const Disabled = meta.story({ render: () => <Attachments disabled /> });

export const Required = meta.story({ render: () => <Attachments required /> });

export const UploadStates = meta.story({ render: () => <Attachments invalid /> });
