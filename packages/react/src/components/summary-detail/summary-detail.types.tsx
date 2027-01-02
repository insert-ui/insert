import {
  SummaryDetailContent,
  SummaryDetailHeadingContent,
  SummaryDetailToggleButton,
} from "./index.ts";

// @ts-expect-error Set baseId on the root or hook so aria-controls points to the panel.
<SummaryDetailContent id="other">Details</SummaryDetailContent>;

// @ts-expect-error The label ID must match the toggle's aria-labelledby.
<SummaryDetailHeadingContent id="other">Summary</SummaryDetailHeadingContent>;

// @ts-expect-error The toggle owns the relationship with the panel.
<SummaryDetailToggleButton aria-controls="other" />;

// @ts-expect-error The toggle reports the current state.
<SummaryDetailToggleButton aria-expanded />;

// @ts-expect-error A toggle inside a form must not submit it.
<SummaryDetailToggleButton type="submit" />;

// @ts-expect-error The toggle supplies its own icon.
<SummaryDetailToggleButton>Label</SummaryDetailToggleButton>;
