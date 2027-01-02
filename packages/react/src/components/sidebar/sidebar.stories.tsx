import { useState, useId } from "react";
import IconApps from "@tabler/icons-react/icons/IconApps";
import IconHome from "@tabler/icons-react/icons/IconHome";
import IconMessage from "@tabler/icons-react/icons/IconMessage";
import {
  Box,
  Button,
  Icon,
  Sidebar,
  SidebarHeader,
  SidebarHeaderLabel,
  SidebarHeaderIconButton,
  SidebarBody,
  SidebarFooter,
  SidebarCollapseButton,
  SidebarNavigation,
  SidebarNavigationDisclosure,
  SidebarNavigationDisclosureHeadingWrapper,
  SidebarNavigationDisclosureHeading,
  SidebarNavigationDisclosurePanel,
  SidebarNavigationItem,
  SidebarNavigationSeparator,
  SidebarPushContentWrapper,
  SidebarOverlayContentWrapper,
  SidebarBetaBadge,
  Text,
} from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Sidebar" });

function Console({
  closed = false,
  compact = false,
  header = false,
  hide = false,
  overlay = false,
} = {}) {
  const [collapsed, setCollapsed] = useState(closed);
  const [expanded, setExpanded] = useState(true);
  const [beta, setBeta] = useState(false);
  const id = useId();
  const variant = compact ? "compact" : "default";
  const Content = overlay ? SidebarOverlayContentWrapper : SidebarPushContentWrapper;

  return (
    <Box height="size60" overflow="hidden" transform="translateZ(0)">
      <Sidebar
        collapsed={collapsed}
        i18nMainContentSkipLinkText="Ir al contenido"
        i18nNavigationSkipLinkText="Ir al menú"
        id={id}
        mainContentSkipLinkID={id + "-content"}
        sidebarNavigationSkipLinkID={id + "-navigation"}
        variant={variant}
        {...(header
          ? { i18nTopbarSkipLinkText: "Ir a la cabecera", topbarSkipLinkID: id + "-header" }
          : { i18nTopbarSkipLinkText: undefined, topbarSkipLinkID: undefined })}
      >
        <SidebarHeader>
          <SidebarHeaderIconButton as="a" href={"#" + id + "-content"}>
            <Icon icon={IconApps} title="Ir a la consola" />
          </SidebarHeaderIconButton>
          <SidebarHeaderLabel>Consola</SidebarHeaderLabel>
        </SidebarHeader>
        <SidebarBody>
          <SidebarNavigation aria-label="Principal" hideItemsOnCollapse={hide} hierarchical>
            <SidebarNavigationItem
              href={"#" + id + "-content"}
              icon={<Icon decorative icon={IconHome} />}
            >
              Inicio
            </SidebarNavigationItem>
            <SidebarNavigationDisclosure isExpanded={expanded} onExpandedChange={setExpanded}>
              <SidebarNavigationDisclosureHeadingWrapper>
                <SidebarNavigationDisclosureHeading
                  icon={<Icon decorative icon={IconMessage} />}
                  selected
                >
                  Mensajes
                </SidebarNavigationDisclosureHeading>
                <SidebarBetaBadge aria-expanded={beta} as="button" onClick={() => setBeta(!beta)}>
                  Beta
                </SidebarBetaBadge>
              </SidebarNavigationDisclosureHeadingWrapper>
              <SidebarNavigationDisclosurePanel>
                <SidebarNavigationItem href={"#" + id + "-content"} selected>
                  Resumen
                </SidebarNavigationItem>
                <SidebarNavigationDisclosure defaultExpanded>
                  <SidebarNavigationDisclosureHeadingWrapper>
                    <SidebarNavigationDisclosureHeading>Probar</SidebarNavigationDisclosureHeading>
                  </SidebarNavigationDisclosureHeadingWrapper>
                  <SidebarNavigationDisclosurePanel>
                    <SidebarNavigationItem href={"#" + id + "-content"}>
                      Enviar un SMS
                    </SidebarNavigationItem>
                  </SidebarNavigationDisclosurePanel>
                </SidebarNavigationDisclosure>
              </SidebarNavigationDisclosurePanel>
            </SidebarNavigationDisclosure>
            <SidebarNavigationSeparator />
            <SidebarNavigationDisclosure isDisabled>
              <SidebarNavigationDisclosureHeadingWrapper>
                <SidebarNavigationDisclosureHeading>Vídeo</SidebarNavigationDisclosureHeading>
                <SidebarBetaBadge as="span">Beta</SidebarBetaBadge>
              </SidebarNavigationDisclosureHeadingWrapper>
              <SidebarNavigationDisclosurePanel>Vídeo</SidebarNavigationDisclosurePanel>
            </SidebarNavigationDisclosure>
          </SidebarNavigation>
        </SidebarBody>
        <SidebarFooter>
          <SidebarCollapseButton
            i18nCollapseLabel="Cerrar menú"
            i18nExpandLabel="Abrir menú"
            onPress={() => setCollapsed(!collapsed)}
          />
        </SidebarFooter>
      </Sidebar>
      <Content collapsed={collapsed} padding="space50" variant={variant}>
        {header && (
          <Box as="header" id={id + "-header"} tabIndex={-1}>
            Mi cuenta
          </Box>
        )}
        <Box aria-label="Resumen" as="section" id={id + "-content"} tabIndex={-1}>
          <Button
            aria-controls={id}
            aria-expanded={!collapsed}
            onPress={() => setCollapsed(!collapsed)}
            variant="secondary"
          >
            Alternar menú
          </Button>
          <Text as="p">Resumen de mensajes</Text>
          {beta && <Text as="p">Esta función está en fase de prueba.</Text>}
        </Box>
      </Content>
    </Box>
  );
}

export const Push = meta.story({ render: () => <Console header /> });

export const CompactPush = meta.story({ render: () => <Console closed compact /> });

export const Overlay = meta.story({ render: () => <Console closed overlay /> });

export const CompactOverlay = meta.story({ render: () => <Console compact hide overlay /> });
