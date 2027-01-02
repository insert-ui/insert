import { Callout, CalloutList } from "./index.ts";

// @ts-expect-error The app must translate the icon label.
<Callout variant="new" />;

// @ts-expect-error A dismiss button needs a translated name.
<Callout i18nLabel="Nouveau" onDismiss={() => undefined} variant="new" />;

// @ts-expect-error A list needs a marker order.
<CalloutList />;
