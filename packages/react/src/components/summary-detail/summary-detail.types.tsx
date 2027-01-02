import { SummaryDetail, SummaryDetailHeadingContent } from "./index.ts";
import { Disclosure, DisclosureHeading } from "../disclosure/index.ts";

// @ts-expect-error The app supplies the visible heading.
<DisclosureHeading as="h2" variant="heading20" />;

// @ts-expect-error The app supplies the summary label.
<SummaryDetailHeadingContent />;

// @ts-expect-error The label ID must match the toggle's aria-labelledby.
<SummaryDetailHeadingContent id="other">Summary</SummaryDetailHeadingContent>;

// @ts-expect-error Use defaultExpanded.
<SummaryDetail visible>Details</SummaryDetail>;

// @ts-expect-error Use isExpanded and onExpandedChange.
<Disclosure state={{ visible: true }}>Details</Disclosure>;
