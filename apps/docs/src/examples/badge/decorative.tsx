import { Badge, Box, Icon } from "@insert-ui/react";
import IconMessage from "@tabler/icons-react/icons/IconMessage";
import IconPhone from "@tabler/icons-react/icons/IconPhone";
import IconPhoto from "@tabler/icons-react/icons/IconPhoto";
import IconPrinter from "@tabler/icons-react/icons/IconPrinter";

export default function DecorativeExample() {
  return (
    <Box columnGap="space40" display="flex" flexWrap="wrap">
      <Badge as="span" variant="decorative10">
        <Icon decorative icon={IconPhone} />
        Voice
      </Badge>
      <Badge as="span" variant="decorative20">
        <Icon decorative icon={IconMessage} />
        SMS
      </Badge>
      <Badge as="span" variant="decorative30">
        <Icon decorative icon={IconPhoto} />
        MMS
      </Badge>
      <Badge as="span" variant="decorative40">
        <Icon decorative icon={IconPrinter} />
        Fax
      </Badge>
    </Box>
  );
}
