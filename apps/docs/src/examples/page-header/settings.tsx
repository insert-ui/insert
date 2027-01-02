import {
  Breadcrumb,
  BreadcrumbItem,
  InPageNavigation,
  InPageNavigationItem,
  PageHeader,
  PageHeaderDetails,
  PageHeaderHeading,
  PageHeaderInPageNavigation,
  PageHeaderParagraph,
  PageHeaderSetting,
} from "@insert-ui/react";

export default function SettingsExample() {
  return (
    <PageHeader size="default">
      <PageHeaderSetting>
        <Breadcrumb aria-label="Settings breadcrumb">
          <BreadcrumbItem href="#">Phone numbers</BreadcrumbItem>
          <BreadcrumbItem href="#">Manage</BreadcrumbItem>
        </Breadcrumb>
      </PageHeaderSetting>
      <PageHeaderDetails>
        <PageHeaderHeading>Billing settings</PageHeaderHeading>
        <PageHeaderParagraph>
          Use a number you own as the caller ID or recipient for outbound calls and messages. You
          can always use numbers you buy from Twilio or port to Twilio as caller IDs.
        </PageHeaderParagraph>
      </PageHeaderDetails>
      <PageHeaderInPageNavigation>
        <InPageNavigation aria-label="Billing settings">
          <InPageNavigationItem currentPage href="#">
            Invoicing
          </InPageNavigationItem>
          <InPageNavigationItem href="#">Service address</InPageNavigationItem>
          <InPageNavigationItem href="#">Tax information</InPageNavigationItem>
        </InPageNavigation>
      </PageHeaderInPageNavigation>
    </PageHeader>
  );
}
