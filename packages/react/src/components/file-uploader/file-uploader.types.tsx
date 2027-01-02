import { FileUploaderItem } from "./index.ts";

// @ts-expect-error The remove action needs an accessible name.
<FileUploaderItem />;

// @ts-expect-error The spinner needs a translated title.
<FileUploaderItem i18nButtonText="Cancelar" variant="loading" />;

// @ts-expect-error The error icon needs a translated title.
<FileUploaderItem i18nButtonText="Quitar" variant="error" />;
