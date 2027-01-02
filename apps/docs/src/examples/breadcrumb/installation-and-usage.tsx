import { Breadcrumb, BreadcrumbItem } from "@insert-ui/react";

export default function InstallationAndUsageExample() {
  return (
    <Breadcrumb aria-label="Example items">
      <BreadcrumbItem href="#about-breadcrumb">Item One</BreadcrumbItem>
      <BreadcrumbItem href="#default-breadcrumb">Item Two</BreadcrumbItem>
    </Breadcrumb>
  );
}
