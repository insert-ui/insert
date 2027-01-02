import { Breadcrumb, BreadcrumbItem } from "@insert-ui/react";

export default function DefaultBreadcrumbExample() {
  return (
    <Breadcrumb aria-label="default breadcrumb">
      <BreadcrumbItem href="#about-breadcrumb">Phone Numbers</BreadcrumbItem>
      <BreadcrumbItem href="#default-breadcrumb">Active Numbers</BreadcrumbItem>
    </Breadcrumb>
  );
}
