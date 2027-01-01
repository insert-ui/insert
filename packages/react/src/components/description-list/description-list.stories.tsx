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
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Description List" });

export const Default = meta.story({
  render: () => (
    <DescriptionList>
      <DescriptionListSet>
        <DescriptionListTerm>Description list term</DescriptionListTerm>
        <DescriptionListDetails>Description list details</DescriptionListDetails>
      </DescriptionListSet>
    </DescriptionList>
  ),
});

export const MultipleTerms = meta.story({
  render: () => (
    <DescriptionList>
      <DescriptionListSet>
        <DescriptionListTerm>Firefox</DescriptionListTerm>
        <DescriptionListTerm>Mozilla Firefox</DescriptionListTerm>
        <DescriptionListTerm>Fx</DescriptionListTerm>
        <DescriptionListDetails>
          A free, open source, cross-platform, graphical web browser developed by the Mozilla
          Corporation and hundreds of volunteers.
        </DescriptionListDetails>
      </DescriptionListSet>
    </DescriptionList>
  ),
});

export const MultipleDetails = meta.story({
  render: () => (
    <DescriptionList>
      <DescriptionListSet>
        <DescriptionListTerm>Account SIDs</DescriptionListTerm>
        <DescriptionListDetails>ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx1</DescriptionListDetails>
        <DescriptionListDetails>ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx2</DescriptionListDetails>
        <DescriptionListDetails>ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx3</DescriptionListDetails>
      </DescriptionListSet>
    </DescriptionList>
  ),
});

export const MultipleTermsAndDetails = meta.story({
  render: () => (
    <DescriptionList>
      <DescriptionListSet>
        <DescriptionListTerm>Conference SID</DescriptionListTerm>
        <DescriptionListDetails>CFdbdfc9678d4bf13f359ec53b75affa08</DescriptionListDetails>
      </DescriptionListSet>
      <DescriptionListSet>
        <DescriptionListTerm>Status</DescriptionListTerm>
        <DescriptionListDetails>
          <Box alignItems="center" display="flex" gap="space20">
            <Icon color="colorTextIconSuccess" decorative icon={IconCircleCheck} />
            <Text as="span">Complete</Text>
          </Box>
        </DescriptionListDetails>
      </DescriptionListSet>
      <DescriptionListSet>
        <DescriptionListTerm>Reason ended</DescriptionListTerm>
        <DescriptionListDetails>Moderator hung up</DescriptionListDetails>
      </DescriptionListSet>
      <DescriptionListSet>
        <DescriptionListTerm>Participants</DescriptionListTerm>
        <DescriptionListDetails>Roy Hughes</DescriptionListDetails>
        <DescriptionListDetails>Anne Finkle</DescriptionListDetails>
        <DescriptionListDetails>Blake Johnson</DescriptionListDetails>
      </DescriptionListSet>
      <DescriptionListSet>
        <DescriptionListTerm>Duration</DescriptionListTerm>
        <DescriptionListDetails>0h 6min 24sec</DescriptionListDetails>
      </DescriptionListSet>
      <DescriptionListSet>
        <DescriptionListTerm>Conference title</DescriptionListTerm>
        <DescriptionListTerm>Friendly name</DescriptionListTerm>
        <DescriptionListDetails>Brand meeting</DescriptionListDetails>
      </DescriptionListSet>
    </DescriptionList>
  ),
});

export const EmptyState = meta.story({
  render: () => (
    <DescriptionList>
      <DescriptionListSet>
        <DescriptionListTerm>Name</DescriptionListTerm>
        <DescriptionListDetails>Ramon Hughes</DescriptionListDetails>
      </DescriptionListSet>
      <DescriptionListSet>
        <DescriptionListTerm>Phone number</DescriptionListTerm>
        <DescriptionListDetails>-</DescriptionListDetails>
      </DescriptionListSet>
      <DescriptionListSet>
        <DescriptionListTerm>Email address</DescriptionListTerm>
        <DescriptionListDetails>ramonhughes@abc.com</DescriptionListDetails>
      </DescriptionListSet>
    </DescriptionList>
  ),
});

export const FixedWidth = meta.story({
  render: () => (
    <Box
      borderColor="colorBorderDecorative20Weaker"
      borderStyle="solid"
      borderWidth="borderWidth20"
      maxWidth="size20"
      padding="space40"
    >
      <DescriptionList>
        <DescriptionListSet>
          <DescriptionListTerm>Friendly name</DescriptionListTerm>
          <DescriptionListDetails>My dummy account</DescriptionListDetails>
        </DescriptionListSet>
        <DescriptionListSet>
          <DescriptionListTerm>Account SID</DescriptionListTerm>
          <DescriptionListDetails>ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx2</DescriptionListDetails>
        </DescriptionListSet>
      </DescriptionList>
    </Box>
  ),
});

export const Customized = meta.story({
  render: () => (
    <DescriptionList color="colorTextDecorative20" fontFamily="fontFamilyCode">
      <DescriptionListSet backgroundColor="colorBackgroundDecorative30Weakest">
        <DescriptionListTerm fontWeight="fontWeightExtrabold">Account names</DescriptionListTerm>
        <DescriptionListDetails color="colorTextDecorative40" marginLeft="space50">
          My account 1
        </DescriptionListDetails>
        <DescriptionListDetails color="colorTextDecorative40" marginLeft="space50">
          My account 2
        </DescriptionListDetails>
      </DescriptionListSet>
    </DescriptionList>
  ),
});
