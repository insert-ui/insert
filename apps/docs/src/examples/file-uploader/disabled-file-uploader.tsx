import {
  FileUploader,
  FileUploaderLabel,
  FileUploaderHelpText,
  FileUploaderDropzone,
  FileUploaderDropzoneText,
} from "@insert-ui/react";

export default function DisabledFileUploader() {
  return (
    <FileUploader disabled name="attachments">
      <FileUploaderLabel>Upload files</FileUploaderLabel>
      <FileUploaderHelpText>Files can be up to 50 MB.</FileUploaderHelpText>
      <FileUploaderDropzone acceptedMimeTypes={["image/*", "application/pdf"]} multiple>
        <FileUploaderDropzoneText>Browse for files</FileUploaderDropzoneText>
      </FileUploaderDropzone>
    </FileUploader>
  );
}
