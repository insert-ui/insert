import {
  Breadcrumb,
  BreadcrumbItem,
  Button,
  Icon,
  InPageNavigation,
  InPageNavigationItem,
  PageHeader,
  PageHeaderActions,
  PageHeaderDetails,
  PageHeaderHeading,
  PageHeaderInPageNavigation,
  PageHeaderKeyword,
  PageHeaderParagraph,
  PageHeaderSetting,
  Text,
} from "@insert-ui/react";
import IconArrowRight from "@tabler/icons-react/icons/IconArrowRight";
import IconSparkles from "@tabler/icons-react/icons/IconSparkles";

export default function DefaultExample() {
  return (
    <PageHeader size="default">
      <PageHeaderSetting>
        <Breadcrumb aria-label="Billing breadcrumb">
          <BreadcrumbItem href="#">Manage billing</BreadcrumbItem>
        </Breadcrumb>
      </PageHeaderSetting>
      <PageHeaderDetails>
        <PageHeaderKeyword>
          <Text
            alignItems="center"
            as="span"
            backgroundColor="colorBackgroundNew"
            borderRadius="borderRadius20"
            color="colorTextNew"
            display="inline-flex"
            gap="space20"
            paddingX="space20"
          >
            <Icon decorative icon={IconSparkles} />
            Beta
          </Text>
        </PageHeaderKeyword>
        <PageHeaderHeading>Subscriptions</PageHeaderHeading>
        <PageHeaderActions>
          <Button variant="primary">
            Add a subscription <Icon decorative icon={IconArrowRight} />
          </Button>
        </PageHeaderActions>
        <PageHeaderParagraph>
          Manage your subscriptions. Prices can exclude taxes, fees, support, expert services and
          some products.
        </PageHeaderParagraph>
      </PageHeaderDetails>
      <PageHeaderInPageNavigation>
        <InPageNavigation aria-label="Billing">
          <InPageNavigationItem currentPage href="#">
            Subscriptions
          </InPageNavigationItem>
          <InPageNavigationItem href="#">Recurring items</InPageNavigationItem>
        </InPageNavigation>
      </PageHeaderInPageNavigation>
    </PageHeader>
  );
}
