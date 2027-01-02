import {
  Avatar,
  Box,
  Button,
  Icon,
  InPageNavigation,
  InPageNavigationItem,
  PageHeader,
  PageHeaderActions,
  PageHeaderDetails,
  PageHeaderHeading,
  PageHeaderInPageNavigation,
  PageHeaderMeta,
  PageHeaderPrefix,
  Text,
} from "@insert-ui/react";
import IconDots from "@tabler/icons-react/icons/IconDots";
import IconUser from "@tabler/icons-react/icons/IconUser";

export default function CompactExample() {
  return (
    <Box
      borderColor="colorBorderDecorative10Weaker"
      borderRadius="borderRadius20"
      borderStyle="solid"
      borderWidth="borderWidth10"
      maxWidth="size50"
      padding="space50"
    >
      <PageHeader size="compact">
        <PageHeaderDetails>
          <PageHeaderPrefix>
            <Avatar icon={IconUser} name="Parker Smith" size="sizeIcon100" />
          </PageHeaderPrefix>
          <PageHeaderHeading as="h2">Parker Smith</PageHeaderHeading>
          <PageHeaderActions>
            <Button size="small" variant="secondary">
              Edit
            </Button>
            <Button aria-label="More customer actions" size="small" variant="secondary">
              <Icon decorative icon={IconDots} />
            </Button>
          </PageHeaderActions>
          <PageHeaderMeta>
            Customer since June 11, 2009
            <Text
              as="span"
              backgroundColor="colorBackgroundSuccessWeakest"
              borderRadius="borderRadius20"
              color="colorText"
              paddingX="space20"
            >
              Online
            </Text>
          </PageHeaderMeta>
        </PageHeaderDetails>
        <PageHeaderInPageNavigation>
          <InPageNavigation aria-label="Customer">
            <InPageNavigationItem currentPage href="#">
              Customer details
            </InPageNavigationItem>
            <InPageNavigationItem href="#">Customer history</InPageNavigationItem>
          </InPageNavigation>
        </PageHeaderInPageNavigation>
      </PageHeader>
    </Box>
  );
}
