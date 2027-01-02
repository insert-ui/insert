import { DisplayPill, DisplayPillGroup, Icon } from "@insert-ui/react";
import IconBrandTwilio from "@tabler/icons-react/icons/IconBrandTwilio";
import IconChartPie from "@tabler/icons-react/icons/IconChartPie";

export default function DisplayPillGroupExample() {
  return (
    <DisplayPillGroup aria-label="Products">
      <DisplayPill href="https://www.twilio.com/segment-hello">
        <Icon decorative icon={IconChartPie} size="sizeIcon10" />
        Segment
      </DisplayPill>
      <DisplayPill>Flex</DisplayPill>
      <DisplayPill href="https://sendgrid.com/">SendGrid</DisplayPill>
      <DisplayPill>
        <Icon decorative icon={IconBrandTwilio} size="sizeIcon10" />
        Twilio
      </DisplayPill>
    </DisplayPillGroup>
  );
}
