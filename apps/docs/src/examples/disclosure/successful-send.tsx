import IconCircleCheck from "@tabler/icons-react/icons/IconCircleCheck";
import {
  Disclosure,
  DisclosureContent,
  DisclosureHeading,
  Icon,
  MediaBody,
  MediaFigure,
  MediaObject,
  Text,
} from "@insert-ui/react";

export default function SuccessfulSend() {
  return (
    <Disclosure variant="contained" visible>
      <DisclosureHeading as="h2" variant="heading30">
        <MediaObject verticalAlign="center">
          <MediaBody>
            Message details{" "}
            <Text as="span" color="colorTextWeak" fontSize="fontSize50" marginRight="space30">
              - Successful send
            </Text>
          </MediaBody>
          <MediaFigure>
            <Icon
              color="colorTextIconSuccess"
              decorative={false}
              icon={IconCircleCheck}
              title="Success"
            />
          </MediaFigure>
        </MediaObject>
      </DisclosureHeading>
      <DisclosureContent>Your message was sent successfully.</DisclosureContent>
    </Disclosure>
  );
}
