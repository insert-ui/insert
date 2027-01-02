import { Popover } from "react-aria-components/Popover";
import {
  BadgeVariants,
  Box,
  Button,
  Menu,
  MenuBadge,
  MenuHeader,
  MenuItem,
  MenuSection,
  MenuSeparator,
  MenuTrigger,
  SubmenuTrigger,
} from "@insert-ui/react";
import { useRef, type ReactNode } from "react";
import { UNSAFE_PortalProvider } from "react-aria/PortalProvider";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Menu" });

function Themed({ children }: { children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);

  return (
    <Box ref={container}>
      <UNSAFE_PortalProvider getContainer={() => container.current}>
        {children}
      </UNSAFE_PortalProvider>
    </Box>
  );
}

export const Actions = meta.story({
  render: () => (
    <Themed>
      <MenuTrigger>
        <Button>Editar</Button>
        <Popover>
          <Menu aria-label="Editar">
            <MenuItem>Cortar</MenuItem>
            <MenuItem aria-keyshortcuts="Meta+S" isDisabled>
              Guardar
            </MenuItem>
            <MenuItem variant="destructive">Borrar</MenuItem>
            <MenuSeparator />
            <MenuSection>
              <MenuHeader>Archivo</MenuHeader>
              <MenuItem href="#docs">Documentación</MenuItem>
              <MenuItem variant="destructive">Eliminar archivo</MenuItem>
            </MenuSection>
            <SubmenuTrigger>
              <MenuItem>Preferencias</MenuItem>
              <Popover>
                <Menu aria-label="Preferencias">
                  <MenuItem>Idioma</MenuItem>
                  <MenuItem>Teclado</MenuItem>
                </Menu>
              </Popover>
            </SubmenuTrigger>
          </Menu>
        </Popover>
      </MenuTrigger>
    </Themed>
  ),
});

export const Choices = meta.story({
  render: () => (
    <Themed>
      <MenuTrigger>
        <Button variant="secondary">View</Button>
        <Popover>
          <Menu aria-label="View" shouldCloseOnSelect={false}>
            <MenuSection defaultSelectedKeys={["grid"]} selectionMode="single">
              <MenuHeader>Layout</MenuHeader>
              <MenuItem id="grid">Grid</MenuItem>
              <MenuItem id="list">List</MenuItem>
            </MenuSection>
            <MenuSeparator />
            <MenuSection defaultSelectedKeys={["bold"]} selectionMode="multiple">
              <MenuHeader>Format</MenuHeader>
              <MenuItem id="bold">Bold</MenuItem>
              <MenuItem id="italic">Italic</MenuItem>
              <MenuItem id="strike" isDisabled>
                Strike
              </MenuItem>
            </MenuSection>
          </Menu>
        </Popover>
      </MenuTrigger>
    </Themed>
  ),
});

export const Badges = meta.story({
  render: () => (
    <Themed>
      <Box display="flex" flexWrap="wrap" gap="space40">
        {BadgeVariants.map((variant) => (
          <MenuTrigger key={variant}>
            <MenuBadge i18nButtonLabel={"Cambiar cuenta " + variant} variant={variant}>
              {variant}
            </MenuBadge>
            <Popover>
              <Menu aria-label="Cuentas">
                <MenuItem>Casa</MenuItem>
                <MenuItem>Trabajo</MenuItem>
              </Menu>
            </Popover>
          </MenuTrigger>
        ))}
      </Box>
    </Themed>
  ),
});
