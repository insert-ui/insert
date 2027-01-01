import { Box, Breadcrumb, BreadcrumbItem, Text } from "@insert-ui/react";

export default function UseThePageHeadingExample() {
  return (
    <Box display="grid" gap="space50">
      <Box>
        <Text as="p">Do: Link to the parent</Text>
        <Breadcrumb aria-label="Do: Link to the parent">
          <BreadcrumbItem href="#about-breadcrumb">Phone Numbers</BreadcrumbItem>
          <BreadcrumbItem href="#default-breadcrumb">Buy new number</BreadcrumbItem>
        </Breadcrumb>
      </Box>
      <Box>
        <Text as="p">Don’t: Repeated page name</Text>
        <Breadcrumb aria-label="Don’t: Repeated page name">
          <BreadcrumbItem href="#about-breadcrumb">Phone Numbers</BreadcrumbItem>
          <BreadcrumbItem>Buy new number</BreadcrumbItem>
        </Breadcrumb>
      </Box>
    </Box>
  );
}
