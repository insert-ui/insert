import {
  FileUploader,
  FileUploaderLabel,
  FileUploaderHelpText,
  FileUploaderDropzone,
  FileUploaderDropzoneText,
  FileUploaderErrorText,
  FileUploaderItemsList,
  FileUploaderItem,
  FileUploaderItemTitle,
  FileUploaderItemDescription,
  Icon,
} from "@insert-ui/react";
import IconDownload from "@tabler/icons-react/icons/IconDownload";
import { useState } from "react";

export default function ErrorFileUploader() {
  const [files, setFiles] = useState([
    { description: "9.2 MB", error: false, name: "File1.png" },
    {
      description: "This file is too big. You can upload files up to 50 MB.",
      error: true,
      name: "File2.png",
    },
  ]);

  const failed = files.some((file) => file.error);

  return (
    <FileUploader name="attachments" required>
      <FileUploaderLabel>Upload files</FileUploaderLabel>
      <FileUploaderHelpText>Files can be up to 50 MB.</FileUploaderHelpText>
      <FileUploaderDropzone
        acceptedMimeTypes={["image/*", "application/pdf"]}
        aria-invalid={failed}
        multiple
      >
        <FileUploaderDropzoneText>Browse for files</FileUploaderDropzoneText>
      </FileUploaderDropzone>
      {failed && (
        <FileUploaderErrorText>
          One of your files failed to upload. Please try again.
        </FileUploaderErrorText>
      )}
      <FileUploaderItemsList>
        {files.map((file) => (
          <FileUploaderItem
            fileIcon={<Icon decorative icon={IconDownload} />}
            i18nButtonText={"Remove " + file.name}
            i18nErrorText="Error"
            key={file.name}
            onButtonClick={() => setFiles(files.filter((entry) => entry !== file))}
            variant={file.error ? "error" : "default"}
          >
            <FileUploaderItemTitle>{file.name}</FileUploaderItemTitle>
            <FileUploaderItemDescription>{file.description}</FileUploaderItemDescription>
          </FileUploaderItem>
        ))}
      </FileUploaderItemsList>
    </FileUploader>
  );
}
