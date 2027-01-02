import { Box, Breadcrumb, BreadcrumbItem, Heading } from "@insert-ui/react";

export default function BreadcrumbWithPageHeadingExample() {
  return (
    <Box>
      <Breadcrumb aria-labelledby="phone-number-heading">
        <BreadcrumbItem href="#about-breadcrumb">Phone Numbers</BreadcrumbItem>
      </Breadcrumb>
      <Heading as="h2" id="phone-number-heading" variant="heading20">
        My phone number
      </Heading>
    </Box>
  );
}
