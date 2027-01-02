import { Box, DialogTrigger, Popover, PopoverDialog, Button } from "@insert-ui/react";
import { useRef } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import { I18nProvider } from "react-aria/I18nProvider";

export default function Example() {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box alignItems="center" display="flex" flexWrap="wrap" gap="space40" ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        <I18nProvider locale="es">
          <DialogTrigger>
            <Button>Abrir popover</Button>
            <Popover>
              <PopoverDialog aria-label="Cita" i18nDismissLabel="Cerrar popover" lang="es">
                “Vivir en las fronteras y en los márgenes, mantener intacta la identidad múltiple y
                la integridad, es como tratar de nadar en un nuevo elemento, un elemento
                ‘extranjero’” — Gloria E. Anzaldúa
              </PopoverDialog>
            </Popover>
          </DialogTrigger>
        </I18nProvider>
      </UNSAFE_PortalProvider>
    </Box>
  );
}
