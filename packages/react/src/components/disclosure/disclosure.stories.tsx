import {
  Box,
  Button,
  Disclosure,
  DisclosurePanel,
  DisclosureHeading,
  type DisclosureVariants,
  Icon,
  MediaBody,
  MediaFigure,
  MediaObject,
  Stack,
  Truncate,
} from "@insert-ui/react";
import IconPhone from "@tabler/icons-react/icons/IconPhone";
import { useState } from "react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Disclosure" });

function Examples({ variant }: { variant: DisclosureVariants }) {
  return (
    <Stack gap="space70" orientation="vertical">
      {(
        ["heading10", "heading20", "heading30", "heading40", "heading50", "heading60"] as const
      ).map((size, index) => (
        <Disclosure defaultExpanded={index % 2 === 0} key={size} variant={variant}>
          <DisclosureHeading as="h2" variant={size}>
            Heading variant {size}
          </DisclosureHeading>
          <DisclosurePanel>Content for {size}</DisclosurePanel>
        </Disclosure>
      ))}
      <Disclosure variant={variant}>
        <DisclosureHeading as="h2" variant="heading20">
          Aenean eu <strong>leo</strong> quam. Pellentesque ornare sem lacinia quam.
          <br />
          Ut fermentum massa justo sit amet risus.
        </DisclosureHeading>
        <DisclosurePanel>More information</DisclosurePanel>
      </Disclosure>
    </Stack>
  );
}

export const Default = meta.story({ render: () => <Examples variant="default" /> });

export const Contained = meta.story({ render: () => <Examples variant="contained" /> });

export const Disabled = meta.story({
  render: () => (
    <Stack gap="space70" orientation="vertical">
      <Disclosure defaultExpanded>
        <DisclosureHeading as="h2" isDisabled variant="heading10">
          Account details
        </DisclosureHeading>
        <DisclosurePanel>Read only</DisclosurePanel>
      </Disclosure>
      <Disclosure variant="contained">
        <DisclosureHeading as="h2" isDisabled variant="heading10">
          Billing details
        </DisclosureHeading>
        <DisclosurePanel>Unavailable</DisclosurePanel>
      </Disclosure>
    </Stack>
  ),
});

export const TruncatedHeader = meta.story({
  render: () => (
    <Box maxWidth="size40">
      <Disclosure variant="contained">
        <DisclosureHeading as="h3" variant="heading30">
          <Truncate title="This is a really long header with truncation">
            This is a really long header with truncation
          </Truncate>
        </DisclosureHeading>
        <DisclosurePanel>More information</DisclosurePanel>
      </Disclosure>
    </Box>
  ),
});

export const MediaObjectHeading = meta.story({
  render: () => (
    <Disclosure variant="contained">
      <DisclosureHeading as="h2" variant="heading30">
        <MediaObject verticalAlign="center">
          <MediaFigure spacing="space10">
            <Icon icon={IconPhone} size="sizeIcon40" title="Phone numbers" />
          </MediaFigure>
          <MediaBody display="flex" flexWrap="wrap" justifyContent="space-between">
            <span>Internet of Things</span>
            <span>$808</span>
          </MediaBody>
        </MediaObject>
      </DisclosureHeading>
      <DisclosurePanel>It works!</DisclosurePanel>
    </Disclosure>
  ),
});

function Delayed() {
  const [expanded, setExpanded] = useState(false);
  const [waiting, setWaiting] = useState(false);

  function requestChange(next: boolean) {
    setWaiting(true);
    setTimeout(() => {
      setExpanded(next);
      setWaiting(false);
    }, 500);
  }

  const label = expanded ? "Hide with delay" : "Show with delay";

  return (
    <Disclosure isExpanded={expanded} onExpandedChange={requestChange} variant="contained">
      <DisclosureHeading as="h2" isPending={waiting} variant="heading20">
        {waiting ? "Please wait..." : label}
      </DisclosureHeading>
      <DisclosurePanel>Disclosure content</DisclosurePanel>
    </Disclosure>
  );
}

export const DelayedResponse = meta.story({ render: () => <Delayed /> });

function Custom() {
  const [expanded, setExpanded] = useState(true);

  return (
    <Disclosure
      isExpanded={expanded}
      onExpandedChange={setExpanded}
      padding="space30"
      variant="contained"
    >
      <DisclosureHeading
        _hover={{ backgroundColor: "colorBackgroundWeakest" }}
        as="h2"
        padding={["space30", null, "space60"]}
        variant="heading30"
      >
        Delivery options
      </DisclosureHeading>
      <DisclosurePanel display="flex" gap="space40" padding="space30">
        <Button onPress={() => setExpanded(false)}>Close</Button>
        <Button variant="secondary">Change address</Button>
      </DisclosurePanel>
    </Disclosure>
  );
}

export const Customization = meta.story({ render: () => <Custom /> });
