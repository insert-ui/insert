import {
  Anchor,
  Avatar,
  Box,
  Breadcrumb,
  BreadcrumbItem,
  Button,
  InPageNavigation,
  InPageNavigationItem,
  PageHeader,
  PageHeaderActions,
  PageHeaderDetails,
  PageHeaderHeading,
  PageHeaderInPageNavigation,
  PageHeaderKeyword,
  PageHeaderMeta,
  PageHeaderParagraph,
  PageHeaderPrefix,
  PageHeaderSeparator,
  PageHeaderSetting,
  Separator,
} from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";
import DefaultExample from "../../../../../apps/docs/src/examples/page-header/default-page-header.tsx";
import InterruptedExample from "../../../../../apps/docs/src/examples/page-header/interrupted-flow.tsx";
import CompactExample from "../../../../../apps/docs/src/examples/page-header/compact-page-header.tsx";
import ObjectDetailsExample from "../../../../../apps/docs/src/examples/page-header/object-details.tsx";
import ObjectsListExample from "../../../../../apps/docs/src/examples/page-header/objects-list.tsx";
import SettingsExample from "../../../../../apps/docs/src/examples/page-header/settings.tsx";
import WizardExample from "../../../../../apps/docs/src/examples/page-header/wizard.tsx";
import UsageExample from "../../../../../apps/docs/src/examples/page-header/usage.tsx";

const meta = preview.meta({ title: "Page Header" });

export const Default = meta.story({ render: () => <DefaultExample /> });

export const Interrupted = meta.story({ render: () => <InterruptedExample /> });

export const Compact = meta.story({ render: () => <CompactExample /> });

export const ObjectDetails = meta.story({ render: () => <ObjectDetailsExample /> });

export const ObjectsList = meta.story({ render: () => <ObjectsListExample /> });

export const Settings = meta.story({ render: () => <SettingsExample /> });

export const Wizard = meta.story({ render: () => <WizardExample /> });

export const Usage = meta.story({ render: () => <UsageExample /> });

export const SeparatorInsteadOfNavigation = meta.story({
  render: () => (
    <PageHeader>
      <PageHeaderDetails>
        <PageHeaderHeading>Subscriptions</PageHeaderHeading>
      </PageHeaderDetails>
      <PageHeaderSeparator>
        <Separator orientation="horizontal" />
      </PageHeaderSeparator>
    </PageHeader>
  ),
});

export const Customized = meta.story({
  render: () => (
    <PageHeader
      backgroundColor="colorBackgroundWeak"
      element="PROJECT"
      padding="space40"
      size="compact"
    >
      <PageHeaderDetails marginBottom="space0">
        <PageHeaderKeyword color="colorText">Add warehouse</PageHeaderKeyword>
        <PageHeaderHeading as="h2" fontSize={{ md: "fontSize60" }} variant="heading20">
          Connect warehouse
        </PageHeaderHeading>
        <PageHeaderMeta columnGap="space20">
          Step 2 <Anchor href="#help">Help</Anchor>
        </PageHeaderMeta>
        <PageHeaderParagraph marginTop="space30">
          Enter your connection details.
        </PageHeaderParagraph>
      </PageHeaderDetails>
    </PageHeader>
  ),
});

export const Wrapped = meta.story({
  render: () => (
    <Box lang="de" maxWidth="size50">
      <PageHeader>
        <PageHeaderSetting>
          <Breadcrumb aria-label="Pfad">
            <BreadcrumbItem href="#">Konten</BreadcrumbItem>
            <BreadcrumbItem href="#">Einstellungen</BreadcrumbItem>
          </Breadcrumb>
        </PageHeaderSetting>
        <PageHeaderDetails>
          <PageHeaderKeyword>Benachrichtigungen verwalten</PageHeaderKeyword>
          <PageHeaderPrefix>
            <Avatar name="Konto" size="sizeIcon90" variant="entity" />
          </PageHeaderPrefix>
          <PageHeaderHeading>
            Benachrichtigungseinstellungen für internationale Nachrichten
          </PageHeaderHeading>
          <PageHeaderActions>
            <Button variant="secondary">Benachrichtigungen für alle Konten bearbeiten</Button>
            <Button variant="secondary">Abbrechen</Button>
          </PageHeaderActions>
          <PageHeaderMeta>
            Ausstehende Verbindungsbestätigungen für alle Telefonnummern{" "}
            <Anchor href="#hilfe">Hilfe und Dokumentation</Anchor>
          </PageHeaderMeta>
          <PageHeaderParagraph>
            Wählen Sie aus, welche Benachrichtigungen Sie für eingehende Nachrichten erhalten
            möchten.
          </PageHeaderParagraph>
        </PageHeaderDetails>
      </PageHeader>
    </Box>
  ),
});

export const RightToLeft = meta.story({
  render: () => (
    <Box dir="rtl" lang="ar">
      <PageHeader size="compact">
        <PageHeaderDetails>
          <PageHeaderPrefix>
            <Avatar name="سارة محمد" size="sizeIcon100" />
          </PageHeaderPrefix>
          <PageHeaderHeading>إعدادات الحساب</PageHeaderHeading>
          <PageHeaderActions>
            <Button size="small" variant="secondary">
              تعديل الحساب
            </Button>
          </PageHeaderActions>
          <PageHeaderMeta>متصل الآن</PageHeaderMeta>
        </PageHeaderDetails>
      </PageHeader>
    </Box>
  ),
});

export const Functions = meta.story({
  render: () => (
    <PageHeader>
      <PageHeaderDetails>
        <PageHeaderPrefix>
          <Avatar name="Twilio Functions" size="sizeIcon90" variant="entity" />
        </PageHeaderPrefix>
        <PageHeaderHeading>Overview</PageHeaderHeading>
        <PageHeaderActions>
          <Button variant="primary">Create service</Button>
        </PageHeaderActions>
        <PageHeaderMeta>
          <Anchor href="#services">Manage services</Anchor>
          <Anchor
            href="https://www.twilio.com/docs/serverless/functions-assets"
            i18nExternalLinkLabel="Opens in a new tab"
            showExternal
          >
            Functions quickstart
          </Anchor>
        </PageHeaderMeta>
        <PageHeaderParagraph>
          Build communication apps in the cloud with Twilio Functions. Write code in Functions and
          store files in Assets.
          <br />
          <br />
          Create a service for each project to keep its functions, assets, deployments and
          environments together.
        </PageHeaderParagraph>
      </PageHeaderDetails>
    </PageHeader>
  ),
});

export const SuperSIMs = meta.story({
  render: () => (
    <PageHeader>
      <PageHeaderDetails>
        <PageHeaderHeading>Super SIMs</PageHeaderHeading>
        <PageHeaderActions>
          <Button variant="secondary">Register a SIM</Button>
          <Button variant="primary">Order SIMs</Button>
        </PageHeaderActions>
      </PageHeaderDetails>
      <PageHeaderInPageNavigation>
        <InPageNavigation aria-label="Super SIMs">
          <InPageNavigationItem currentPage href="#sims">
            SIMs
          </InPageNavigationItem>
          <InPageNavigationItem href="#history">Bulk action history</InPageNavigationItem>
        </InPageNavigation>
      </PageHeaderInPageNavigation>
    </PageHeader>
  ),
});

export const DataGrid = meta.story({
  render: () => (
    <PageHeader>
      <PageHeaderSetting>
        <Breadcrumb aria-label="Component library">
          <BreadcrumbItem href="#components">Components</BreadcrumbItem>
        </Breadcrumb>
      </PageHeaderSetting>
      <PageHeaderDetails>
        <PageHeaderHeading>Data Grid</PageHeaderHeading>
        <PageHeaderMeta>
          Peer review pending <Box as="span">Version 8.2.1</Box>
          <Anchor href="#github">GitHub</Anchor>
          <Anchor href="#storybook">Storybook</Anchor>
        </PageHeaderMeta>
        <PageHeaderParagraph>
          Use an interactive data grid to scan and work with large collections of data.
        </PageHeaderParagraph>
      </PageHeaderDetails>
      <PageHeaderInPageNavigation>
        <InPageNavigation aria-label="Data Grid">
          <InPageNavigationItem currentPage href="#guide">
            Guidelines
          </InPageNavigationItem>
          <InPageNavigationItem href="#api">API</InPageNavigationItem>
          <InPageNavigationItem href="#changelog">Changelog</InPageNavigationItem>
        </InPageNavigation>
      </PageHeaderInPageNavigation>
    </PageHeader>
  ),
});
