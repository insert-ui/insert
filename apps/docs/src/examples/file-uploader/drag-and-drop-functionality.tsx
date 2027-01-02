import {
  Button,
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
  ScreenReaderOnly,
} from "@insert-ui/react";
import IconDownload from "@tabler/icons-react/icons/IconDownload";
import { useCallback, useRef, useState } from "react";

const initialFiles = [
  { id: 0, loading: false, name: "File1.png", size: "9.2 MB" },
  { id: 1, loading: true, name: "File2.png", size: "10.7 MB" },
];

export default function DragAndDrop() {
  const [files, setFiles] = useState(initialFiles);
  const [message, setMessage] = useState("");
  const nextId = useRef(initialFiles.length);
  const input = useRef<HTMLInputElement>(null);

  const simulateUpload = useCallback(
    (list: HTMLUListElement | null) => {
      const pending = files.filter((file) => file.loading);

      if (!list || !pending.length) {
        return;
      }

      const timer = setTimeout(() => {
        setFiles(files.map((file) => ({ ...file, loading: false })));
        setMessage("Finished uploading " + pending.map((file) => file.name).join(", "));
      }, 3000);

      return () => clearTimeout(timer);
    },
    [files],
  );

  function add(selection: FileList | null, action: string) {
    if (!selection?.length) {
      return;
    }

    const added = Array.from(selection, (file) => ({
      id: nextId.current++,
      loading: true,
      name: file.name,
      size: (file.size / 1_000_000).toFixed(2) + " MB",
    }));

    setFiles((previous) => [...previous, ...added]);
    setMessage(action + added.map((file) => file.name).join(", "));
  }

  function readSelection(field: HTMLInputElement) {
    add(field.files, "Uploading ");
    field.value = "";
  }

  return (
    <form
      onReset={() => {
        setFiles([]);
        setMessage("All files cleared");
      }}
    >
      <FileUploader name="attachments">
        <FileUploaderLabel>Upload files</FileUploaderLabel>
        <FileUploaderHelpText>Files can be up to 50 MB.</FileUploaderHelpText>
        <FileUploaderDropzone
          acceptedMimeTypes={["image/*", "application/pdf"]}
          multiple
          onDragEnter={(event) =>
            setMessage(
              "Dragging " +
                event.dataTransfer.items.length +
                (event.dataTransfer.items.length === 1 ? " file" : " files"),
            )
          }
          onDragLeave={(event) =>
            setMessage(
              "Cancelled dragging " +
                event.dataTransfer.items.length +
                (event.dataTransfer.items.length === 1 ? " file" : " files"),
            )
          }
          onDrop={(event) => add(event.dataTransfer.files, "Dropped and uploading ")}
          onInputChange={(event) => readSelection(event.currentTarget)}
          ref={(field) => {
            input.current = field;

            // The browser can accept files before React hydrates this example.
            if (field?.files?.length) {
              readSelection(field);
            }
          }}
        >
          <FileUploaderDropzoneText>Browse for files or drag them here</FileUploaderDropzoneText>
        </FileUploaderDropzone>
        <FileUploaderItemsList ref={simulateUpload}>
          {files.map((file) => (
            <FileUploaderItem
              fileIcon={<Icon decorative icon={IconDownload} />}
              i18nButtonText={"Remove " + file.name}
              i18nLoadingText="Upload in progress"
              key={file.id}
              onButtonClick={() => {
                setFiles(files.filter((entry) => entry.id !== file.id));
                setMessage("Removed " + file.name);
                input.current?.focus();
              }}
              variant={file.loading ? "loading" : "default"}
            >
              <FileUploaderItemTitle>{file.name}</FileUploaderItemTitle>
              <FileUploaderItemDescription>
                {file.loading ? "Uploading..." : file.size}
              </FileUploaderItemDescription>
            </FileUploaderItem>
          ))}
        </FileUploaderItemsList>
        <ScreenReaderOnly role="status">{message}</ScreenReaderOnly>
      </FileUploader>
      <Button marginTop="space40" type="reset" variant="secondary">
        Clear files
      </Button>
    </form>
  );
}
