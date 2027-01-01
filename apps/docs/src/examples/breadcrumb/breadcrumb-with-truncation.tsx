import { Box, Breadcrumb, BreadcrumbItem, Truncate } from "@insert-ui/react";

export default function BreadcrumbWithTruncationExample() {
  return (
    <Breadcrumb aria-label="breadcrumb with truncation">
      <BreadcrumbItem href="#about-breadcrumb">Phone Numbers</BreadcrumbItem>
      <BreadcrumbItem href="#default-breadcrumb">
        <Box as="span" display="inline-flex" maxWidth="size10">
          <Truncate title="Some very long text to truncate">
            Some very long text to truncate
          </Truncate>
        </Box>
      </BreadcrumbItem>
      <BreadcrumbItem>Germany Hotline B</BreadcrumbItem>
    </Breadcrumb>
  );
}
