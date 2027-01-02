import {
  Box,
  InPageNavigation,
  InPageNavigationItem,
  type InPageNavigationProps,
} from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "In Page Navigation" });

const pages = ["Home", "Detection", "Settings"];

const products = [
  "Super SIM",
  "Programmable Wireless",
  "Super Duper SIM",
  "Telephony",
  "Messaging",
  "Voice",
];

function Example({
  labels = pages,
  ...props
}: Omit<InPageNavigationProps, "aria-label"> & { labels?: Array<string> }) {
  return (
    <Box
      backgroundColor={
        props.variant?.startsWith("inverse") ? "colorBackgroundInverse" : "colorBackgroundBody"
      }
      padding="space50"
    >
      <InPageNavigation aria-label="Products" {...props}>
        {labels.map((label) => (
          <InPageNavigationItem
            currentPage={label === labels.at(-1)}
            href={`#${label.toLowerCase().replaceAll(" ", "-")}`}
            key={label}
            title={label}
          >
            {label}
          </InPageNavigationItem>
        ))}
      </InPageNavigation>
    </Box>
  );
}

export const Default = meta.story({ render: () => <Example labels={products.slice(0, 2)} /> });

export const FullWidth = meta.story({ render: () => <Example variant="fullWidth" /> });

export const Inverse = meta.story({ render: () => <Example variant="inverse" /> });

export const InverseFullWidth = meta.story({
  render: () => <Example variant="inverse_fullWidth" />,
});

export const Vertical = meta.story({
  render: () => (
    <Example
      labels={["Super SIM", "Programmable Wireless Telephony Overflow Please Work"]}
      maxWidth="size20"
      orientation="vertical"
    />
  ),
});

export const VerticalInverse = meta.story({
  render: () => <Example orientation="vertical" variant="inverse" />,
});

export const Overflow = meta.story({
  render: () => <Example labels={products} maxWidth="size30" />,
});

export const InverseOverflow = meta.story({
  render: () => <Example dir="rtl" labels={products} maxWidth="size30" variant="inverse" />,
});

export const Custom = meta.story({
  render: () => (
    <InPageNavigation aria-label="Privacy" element="PRIVACY" hideBottomBorder marginBottom="space0">
      <InPageNavigationItem currentPage fontWeight="fontWeightBold" href="#home">
        Home
      </InPageNavigationItem>
      <InPageNavigationItem _hover={{ textDecoration: "underline" }} href="#settings">
        Settings
      </InPageNavigationItem>
    </InPageNavigation>
  ),
});
