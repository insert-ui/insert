import { createRef } from "react";
import { FilePicker, FilePickerButton } from "./index.ts";

const action = <FilePickerButton ref={createRef<HTMLSpanElement>()}>Choose</FilePickerButton>;

// @ts-expect-error The app supplies the empty message.
<FilePicker>{action}</FilePicker>;

// @ts-expect-error The action is a span inside the label.
<FilePickerButton type="button">Choose</FilePickerButton>;

// @ts-expect-error The native input owns the disabled state.
<FilePickerButton disabled>Choose</FilePickerButton>;
