import {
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
  PageHeaderSetting,
} from "@insert-ui/react";

export default function ObjectDetailsExample() {
  return (
    <PageHeader size="default">
      <PageHeaderSetting>
        <Breadcrumb aria-label="Voice breadcrumb">
          <BreadcrumbItem href="#">Voice</BreadcrumbItem>
          <BreadcrumbItem href="#">Calls</BreadcrumbItem>
        </Breadcrumb>
      </PageHeaderSetting>
      <PageHeaderDetails>
        <PageHeaderHeading>Call details</PageHeaderHeading>
        <PageHeaderActions>
          <Button variant="secondary">Give call quality feedback</Button>
        </PageHeaderActions>
      </PageHeaderDetails>
      <PageHeaderInPageNavigation>
        <InPageNavigation aria-label="Call">
          <InPageNavigationItem currentPage href="#">
            Overview
          </InPageNavigationItem>
          <InPageNavigationItem href="#">Insights summary</InPageNavigationItem>
        </InPageNavigation>
      </PageHeaderInPageNavigation>
    </PageHeader>
  );
}
