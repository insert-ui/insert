import type { ComponentPropsWithRef } from "react";
import type { Popover as AriaPopover } from "react-aria-components/Popover";
import type { Dialog } from "react-aria-components/Dialog";
import { Popover, PopoverDialog } from "./index.ts";

declare const layer: ComponentPropsWithRef<typeof AriaPopover>;

declare const dialog: ComponentPropsWithRef<typeof Dialog>;

<Popover {...layer} />;

<PopoverDialog {...dialog} i18nDismissLabel="Cerrar" />;

// @ts-expect-error The app supplies the close button name.
<PopoverDialog aria-label="Detalles">Texto</PopoverDialog>;

// @ts-expect-error React Aria takes a pixel distance.
<Popover offset="space30" />;
