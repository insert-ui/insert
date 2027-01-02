import { MinimizableDialogHeader } from "./index.ts";

// @ts-expect-error The app must name the minimize toggle.
<MinimizableDialogHeader i18nDismissLabel="Fermer">Discussion</MinimizableDialogHeader>;

// @ts-expect-error The app must name the close button.
<MinimizableDialogHeader i18nMinimizeLabel="Réduire">Discussion</MinimizableDialogHeader>;
