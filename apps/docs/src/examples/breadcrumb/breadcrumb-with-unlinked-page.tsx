import { Breadcrumb, BreadcrumbItem } from "@insert-ui/react";

export default function BreadcrumbWithUnlinkedPageExample() {
  return (
    <Breadcrumb aria-label="breadcrumb with unlinked page">
      <BreadcrumbItem href="#about-breadcrumb">Phone Numbers</BreadcrumbItem>
      <BreadcrumbItem href="#default-breadcrumb">Active Numbers</BreadcrumbItem>
      <BreadcrumbItem>Updates</BreadcrumbItem>
    </Breadcrumb>
  );
}
