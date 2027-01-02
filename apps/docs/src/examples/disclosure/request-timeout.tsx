import IconCircleX from "@tabler/icons-react/icons/IconCircleX";
import {
  Disclosure,
  DisclosurePanel,
  DisclosureHeading,
  Icon,
  MediaBody,
  MediaFigure,
  MediaObject,
  Text,
} from "@insert-ui/react";

export default function RequestTimeout() {
  return (
    <Disclosure defaultExpanded variant="contained">
      <DisclosureHeading as="h2" variant="heading30">
        <MediaObject verticalAlign="center">
          <MediaBody>
            Message details{" "}
            <Text as="span" color="colorTextWeak" fontSize="fontSize50" marginRight="space30">
              - Request timeout
            </Text>
          </MediaBody>
          <MediaFigure>
            <Icon color="colorTextIconError" decorative={false} icon={IconCircleX} title="Error" />
          </MediaFigure>
        </MediaObject>
      </DisclosureHeading>
      <DisclosurePanel>Server connection failed. Try again later.</DisclosurePanel>
    </Disclosure>
  );
}
