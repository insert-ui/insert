import { Badge, Box, Icon } from "@insert-ui/react";
import IconCirclesRelation from "@tabler/icons-react/icons/IconCirclesRelation";
import IconMail from "@tabler/icons-react/icons/IconMail";
import IconMessages from "@tabler/icons-react/icons/IconMessages";

export default function BrandExample() {
  return (
    <Box columnGap="space40" display="flex" flexWrap="wrap">
      <Badge as="span" variant="brand10">
        <Icon decorative icon={IconMessages} />
        Twilio CPaaS
      </Badge>
      <Badge as="span" variant="brand20">
        <Icon decorative icon={IconMail} />
        Twilio SendGrid
      </Badge>
      <Badge as="span" variant="brand30">
        <Icon decorative icon={IconCirclesRelation} />
        Twilio Segment CDP
      </Badge>
    </Box>
  );
}
