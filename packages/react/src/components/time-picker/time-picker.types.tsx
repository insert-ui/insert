import { TimePicker } from "./index.ts";

// @ts-expect-error The field always uses native time entry.
<TimePicker type="text" />;

// @ts-expect-error Paste reserves the step for the browser.
<TimePicker step={1} />;

// @ts-expect-error TimePicker excludes Input prefixes.
<TimePicker insertBefore="start" />;

// @ts-expect-error TimePicker excludes Input suffixes.
<TimePicker insertAfter="end" />;
