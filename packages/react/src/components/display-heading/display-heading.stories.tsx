import { DisplayHeading } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Display Heading" });

export const AllVariants = meta.story({
  render: () => (
    <>
      <DisplayHeading as="div" variant="displayHeading10">
        Display Heading 10
      </DisplayHeading>
      <DisplayHeading as="div" variant="displayHeading20">
        Display Heading 20
      </DisplayHeading>
      <DisplayHeading as="div" variant="displayHeading30">
        Display Heading 30
      </DisplayHeading>
    </>
  ),
});

export const DisplayHeading10 = meta.story({
  render: () => (
    <DisplayHeading as="div" variant="displayHeading10">
      Display Heading 10
    </DisplayHeading>
  ),
});

export const DisplayHeading20 = meta.story({
  render: () => (
    <DisplayHeading as="div" variant="displayHeading20">
      Display Heading 20
    </DisplayHeading>
  ),
});

export const DisplayHeading30 = meta.story({
  render: () => (
    <DisplayHeading as="div" variant="displayHeading30">
      Display Heading 30
    </DisplayHeading>
  ),
});

export const Customization = meta.story({
  render: () => (
    <DisplayHeading
      as="div"
      color="colorTextDecorative20"
      overflowWrap="anywhere"
      variant="displayHeading10"
    >
      Display Heading with customization
    </DisplayHeading>
  ),
});

export const Responsive = meta.story({
  render: () => (
    <DisplayHeading
      as="h2"
      fontSize={{ md: "fontSizeDisplay30" }}
      lineHeight={{ md: "lineHeightDisplay30" }}
      marginBottom="space0"
      overflowWrap="anywhere"
      variant="displayHeading30"
    >
      Welcome to Twilio
    </DisplayHeading>
  ),
});
