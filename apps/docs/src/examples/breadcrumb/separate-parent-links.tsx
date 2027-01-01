import { Box, Breadcrumb, BreadcrumbItem, Text } from "@insert-ui/react";

export default function SeparateParentLinksExample() {
  return (
    <Box display="grid" gap="space50">
      <Box>
        <Text as="p">Do: Separate the links</Text>
        <Breadcrumb aria-label="Do: Separate the links">
          <BreadcrumbItem href="#about-breadcrumb">Phone Numbers</BreadcrumbItem>
          <BreadcrumbItem href="#default-breadcrumb">Buy new number</BreadcrumbItem>
        </Breadcrumb>
      </Box>
      <Box>
        <Text as="p">Don’t: Trailing slash</Text>
        <Breadcrumb aria-label="Don’t: Trailing slash">
          <BreadcrumbItem href="#about-breadcrumb">Phone Numbers</BreadcrumbItem>
          <BreadcrumbItem href="#default-breadcrumb">
            Buy new number
            <Text
              aria-hidden="true"
              as="span"
              color="colorTextWeak"
              fontSize="fontSize20"
              paddingInline="space20"
            >
              /
            </Text>
          </BreadcrumbItem>
        </Breadcrumb>
      </Box>
    </Box>
  );
}
