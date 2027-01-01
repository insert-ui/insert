import { Box, Breadcrumb, BreadcrumbItem, Heading } from "@insert-ui/react";

export default function BreadcrumbWithPageHeadingExample() {
  return (
    <Box>
      <Breadcrumb aria-label="breadcrumb with page heading">
        <BreadcrumbItem href="#about-breadcrumb">Phone Numbers</BreadcrumbItem>
      </Breadcrumb>
      <Heading as="h2" variant="heading20">
        My phone number
      </Heading>
    </Box>
  );
}
