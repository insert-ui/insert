import {
  Anchor,
  Avatar,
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
  PageHeaderSetting,
  Text,
} from "@insert-ui/react";

export default function UsageExample() {
  return (
    <PageHeader size="default">
      <PageHeaderSetting>
        <Breadcrumb aria-label="Project breadcrumb">
          <BreadcrumbItem href="#">Projects</BreadcrumbItem>
          <BreadcrumbItem href="#">Warehouse</BreadcrumbItem>
        </Breadcrumb>
      </PageHeaderSetting>
      <PageHeaderDetails>
        <PageHeaderKeyword>Wizard title</PageHeaderKeyword>
        <PageHeaderPrefix>
          <Avatar name="Avatar Name" size="sizeIcon90" />
        </PageHeaderPrefix>
        <PageHeaderHeading>Page title</PageHeaderHeading>
        <PageHeaderActions>
          <Button variant="secondary">Edit</Button>
          <Button variant="secondary">Cancel</Button>
        </PageHeaderActions>
        <PageHeaderMeta>
          <Text as="span" backgroundColor="colorBackgroundSuccessWeakest" paddingX="space20">
            Badge
          </Text>
          Meta
          <Anchor href="#">Meta</Anchor>
        </PageHeaderMeta>
        <PageHeaderParagraph>Paragraph text</PageHeaderParagraph>
      </PageHeaderDetails>
      <PageHeaderInPageNavigation>
        <InPageNavigation aria-label="Page sections">
          <InPageNavigationItem currentPage href="#">
            Overview
          </InPageNavigationItem>
          <InPageNavigationItem href="#">History</InPageNavigationItem>
          <InPageNavigationItem href="#">Settings</InPageNavigationItem>
        </InPageNavigation>
      </PageHeaderInPageNavigation>
    </PageHeader>
  );
}
