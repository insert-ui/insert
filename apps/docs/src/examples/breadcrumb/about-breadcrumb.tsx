import { Breadcrumb, BreadcrumbItem } from "@insert-ui/react";

export default function AboutBreadcrumbExample() {
  return (
    <Breadcrumb aria-label="about breadcrumb">
      <BreadcrumbItem href="#about-breadcrumb">Phone Numbers</BreadcrumbItem>
      <BreadcrumbItem href="#default-breadcrumb">Active Numbers</BreadcrumbItem>
    </Breadcrumb>
  );
}
