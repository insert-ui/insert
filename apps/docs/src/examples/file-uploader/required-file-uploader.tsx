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
  Icon,
} from "@insert-ui/react";
import IconDownload from "@tabler/icons-react/icons/IconDownload";
import { useState } from "react";

export default function RequiredFileUploader() {
  const [files, setFiles] = useState([
    { description: "9.2 MB", name: "File1.png" },
    { description: "10.7 MB", name: "File2.png" },
    { description: "4.1 MB", name: "File3.png" },
  ]);

  return (
    <FileUploader name="attachments" required>
      <FileUploaderLabel>Upload files</FileUploaderLabel>
      <FileUploaderHelpText>Files can be up to 50 MB.</FileUploaderHelpText>
      <FileUploaderDropzone acceptedMimeTypes={["image/*", "application/pdf"]} multiple>
        <FileUploaderDropzoneText>Browse for files</FileUploaderDropzoneText>
      </FileUploaderDropzone>
      <FileUploaderItemsList>
        {files.map((file) => (
          <FileUploaderItem
            fileIcon={<Icon decorative icon={IconDownload} />}
            i18nButtonText={"Remove " + file.name}
            key={file.name}
            onButtonClick={() => setFiles(files.filter((entry) => entry !== file))}
          >
            <FileUploaderItemTitle>{file.name}</FileUploaderItemTitle>
            <FileUploaderItemDescription>{file.description}</FileUploaderItemDescription>
          </FileUploaderItem>
        ))}
      </FileUploaderItemsList>
    </FileUploader>
  );
}
