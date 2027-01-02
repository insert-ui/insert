import {
  Anchor,
  Icon,
  PageHeader,
  PageHeaderDetails,
  PageHeaderHeading,
  PageHeaderMeta,
  PageHeaderSetting,
} from "@insert-ui/react";
import IconArrowLeft from "@tabler/icons-react/icons/IconArrowLeft";

export default function InterruptedExample() {
  return (
    <PageHeader size="default">
      <PageHeaderSetting>
        <Anchor alignItems="center" alignSelf="start" display="inline-flex" gap="space20" href="#">
          <Icon decorative icon={IconArrowLeft} />
          Return to Flex
        </Anchor>
      </PageHeaderSetting>
      <PageHeaderDetails>
        <PageHeaderHeading>Getting started with Segment</PageHeaderHeading>
        <PageHeaderMeta>
          <Anchor href="#">Download the help guide PDF</Anchor>
        </PageHeaderMeta>
      </PageHeaderDetails>
    </PageHeader>
  );
}
