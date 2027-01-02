import { InlineControlGroup } from "./index.ts";

declare const required: boolean;

// @ts-expect-error The marker needs translated text.
<InlineControlGroup legend="Channels" required>
  SMS
</InlineControlGroup>;

// @ts-expect-error The group can become required.
<InlineControlGroup legend="Channels" required={required}>
  SMS
</InlineControlGroup>;

// @ts-expect-error Each group needs a legend.
<InlineControlGroup>SMS</InlineControlGroup>;
