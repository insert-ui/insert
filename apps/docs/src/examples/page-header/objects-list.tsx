import {
  Breadcrumb,
  BreadcrumbItem,
  Button,
  PageHeader,
  PageHeaderActions,
  PageHeaderDetails,
  PageHeaderHeading,
  PageHeaderParagraph,
  PageHeaderSetting,
} from "@insert-ui/react";

export default function ObjectsListExample() {
  return (
    <PageHeader size="default">
      <PageHeaderSetting>
        <Breadcrumb aria-label="Phone numbers breadcrumb">
          <BreadcrumbItem href="#">Phone numbers</BreadcrumbItem>
          <BreadcrumbItem href="#">Manage</BreadcrumbItem>
        </Breadcrumb>
      </PageHeaderSetting>
      <PageHeaderDetails>
        <PageHeaderHeading>Verified caller IDs</PageHeaderHeading>
        <PageHeaderActions>
          <Button variant="primary">Add caller ID</Button>
        </PageHeaderActions>
        <PageHeaderParagraph>
          Use a number you own as the caller ID or recipient for outbound calls and messages. You
          can always use numbers you buy from Twilio or port to Twilio as caller IDs.
        </PageHeaderParagraph>
      </PageHeaderDetails>
    </PageHeader>
  );
}
