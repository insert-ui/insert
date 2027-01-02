import { DatePicker } from "./index.ts";

// @ts-expect-error DatePicker always uses a date input.
<DatePicker type="text" />;

// @ts-expect-error The browser owns the calendar affordance.
<DatePicker insertAfter="calendar" />;

// @ts-expect-error Paste date fields exclude prefixes.
<DatePicker insertBefore="date" />;
