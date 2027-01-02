import { Box, Breadcrumb, BreadcrumbItem, Truncate } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Breadcrumb" });

export const Anchors = meta.story({
  render: () => (
    <Breadcrumb aria-label="Phone number hierarchy">
      <BreadcrumbItem href="#numbers">Phone Numbers</BreadcrumbItem>
      <BreadcrumbItem href="#active">Active Numbers</BreadcrumbItem>
    </Breadcrumb>
  ),
});

export const CurrentPage = meta.story({
  render: () => (
    <Breadcrumb aria-label="Phone number hierarchy">
      <BreadcrumbItem href="#numbers">Phone Numbers</BreadcrumbItem>
      <BreadcrumbItem href="#active">Active Numbers</BreadcrumbItem>
      <BreadcrumbItem>Infrrd Germany hotline B</BreadcrumbItem>
    </Breadcrumb>
  ),
});

export const Truncation = meta.story({
  render: () => (
    <Breadcrumb aria-label="Phone number hierarchy">
      <BreadcrumbItem href="#numbers">Phone Numbers</BreadcrumbItem>
      <BreadcrumbItem href="#active">
        <Box as="span" display="inline-flex" maxWidth="size10">
          <Truncate title="Some very long text to truncate">
            Some very long text to truncate
          </Truncate>
        </Box>
      </BreadcrumbItem>
      <BreadcrumbItem>Infrrd Germany hotline B</BreadcrumbItem>
    </Breadcrumb>
  ),
});

export const Customized = meta.story({
  render: () => (
    <Breadcrumb aria-label="Family hierarchy" fontVariantNumeric="slashed-zero" maxWidth="size30">
      <BreadcrumbItem fontWeight="fontWeightMedium" href="#root">
        0 Great grandparent
      </BreadcrumbItem>
      <BreadcrumbItem href="#grandparent" textDecoration="underline wavy">
        1 Grandparent
      </BreadcrumbItem>
      <BreadcrumbItem aria-current="false">2 Parent</BreadcrumbItem>
      <BreadcrumbItem hidden href="#private">
        Private
      </BreadcrumbItem>
      <BreadcrumbItem _hover={{ textDecoration: "underline" }} href="#child">
        3 First child
      </BreadcrumbItem>
      <BreadcrumbItem fontWeight="fontWeightBold" last>
        Child
      </BreadcrumbItem>
    </Breadcrumb>
  ),
});

export const RightToLeft = meta.story({
  render: () => (
    <Breadcrumb aria-label="مسار التنقل" dir="rtl" lang="ar">
      <BreadcrumbItem href="#numbers">أرقام الهواتف</BreadcrumbItem>
      <BreadcrumbItem href="#active">الأرقام النشطة</BreadcrumbItem>
      <BreadcrumbItem>التحديثات</BreadcrumbItem>
    </Breadcrumb>
  ),
});
