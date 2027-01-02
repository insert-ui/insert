import { StatusBadge } from "../status-badge/index.ts";
import { StatusMenuBadge, StatusMenuItemChild } from "./index.ts";

// @ts-expect-error The app supplies the translated button name.
<StatusMenuBadge variant="ProcessDraft">Brouillon</StatusMenuBadge>;

// @ts-expect-error A translated status must accompany the icon.
<StatusBadge variant="ProcessSuccess" />;

// @ts-expect-error A button name cannot replace the visible status.
<StatusMenuBadge i18nButtonLabel="Modifier" variant="ProcessDraft" />;

// @ts-expect-error Each choice needs visible content.
<StatusMenuItemChild variant="ConnectivityBusy" />;

// @ts-expect-error Account types are not statuses.
<StatusBadge variant="subaccount">Compte</StatusBadge>;
