import {
  Breadcrumb,
  BreadcrumbItem,
  PageHeader,
  PageHeaderDetails,
  PageHeaderHeading,
  PageHeaderKeyword,
  PageHeaderParagraph,
  PageHeaderSetting,
  ProgressStepComplete,
  ProgressStepCurrent,
  ProgressStepIncomplete,
  ProgressStepSeparator,
  ProgressSteps,
} from "@insert-ui/react";

export default function WizardExample() {
  return (
    <PageHeader size="default">
      <PageHeaderSetting>
        <Breadcrumb aria-label="Warehouse breadcrumb">
          <BreadcrumbItem href="#">Sources</BreadcrumbItem>
          <BreadcrumbItem href="#">Warehouses</BreadcrumbItem>
        </Breadcrumb>
        <ProgressSteps aria-label="Add warehouse">
          <ProgressStepComplete>Select warehouse type</ProgressStepComplete>
          <ProgressStepSeparator />
          <ProgressStepCurrent>Connect warehouse</ProgressStepCurrent>
          <ProgressStepSeparator />
          <ProgressStepIncomplete>Set sync schedule</ProgressStepIncomplete>
        </ProgressSteps>
      </PageHeaderSetting>
      <PageHeaderDetails>
        <PageHeaderKeyword>Add warehouse</PageHeaderKeyword>
        <PageHeaderHeading>Connect Azure SQL data warehouse</PageHeaderHeading>
        <PageHeaderParagraph>
          Follow these steps to set up your Azure SQL data warehouse.
        </PageHeaderParagraph>
      </PageHeaderDetails>
    </PageHeader>
  );
}
