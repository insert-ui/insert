import {
  Box,
  DescriptionList,
  DescriptionListDetails,
  DescriptionListSet,
  DescriptionListTerm,
  Icon,
  Text,
} from "@insert-ui/react";
import IconCircleCheck from "@tabler/icons-react/icons/IconCircleCheck";
import IconCircleX from "@tabler/icons-react/icons/IconCircleX";
import IconClock from "@tabler/icons-react/icons/IconClock";

export default function DescriptionListWithIcon() {
  return (
    <DescriptionList>
      <DescriptionListSet>
        <DescriptionListTerm>Phone</DescriptionListTerm>
        <DescriptionListDetails>
          <Box alignItems="center" display="flex" gap="space20">
            <Icon color="colorTextIconSuccess" decorative icon={IconCircleCheck} />
            <Text as="span">Success</Text>
          </Box>
        </DescriptionListDetails>
      </DescriptionListSet>
      <DescriptionListSet>
        <DescriptionListTerm>Email</DescriptionListTerm>
        <DescriptionListDetails>
          <Box alignItems="center" display="flex" gap="space20">
            <Icon color="colorTextIconError" decorative icon={IconCircleX} />
            <Text as="span">Error</Text>
          </Box>
        </DescriptionListDetails>
      </DescriptionListSet>
      <DescriptionListSet>
        <DescriptionListTerm>SMS</DescriptionListTerm>
        <DescriptionListDetails>
          <Box alignItems="center" display="flex" gap="space20">
            <Icon color="colorTextIconNeutral" decorative icon={IconClock} />
            <Text as="span">In-progress</Text>
          </Box>
        </DescriptionListDetails>
      </DescriptionListSet>
    </DescriptionList>
  );
}
