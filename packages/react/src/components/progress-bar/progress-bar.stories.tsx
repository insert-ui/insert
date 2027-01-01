import { Box, ProgressBar, ProgressBarFill, ProgressBarLabel, Stack, Text } from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";
import ReviewSubmission from "../../../../../apps/docs/src/examples/progress-bar/default.tsx";
import Registration from "../../../../../apps/docs/src/examples/progress-bar/disabled.tsx";
import RetryUpload from "../../../../../apps/docs/src/examples/progress-bar/error.tsx";
import FileConversion from "../../../../../apps/docs/src/examples/progress-bar/indeterminate.tsx";
import OtherLabels from "../../../../../apps/docs/src/examples/progress-bar/other-labels.tsx";
import FileUpload from "../../../../../apps/docs/src/examples/progress-bar/min-and-max-values.tsx";
import BirthdayReplies from "../../../../../apps/docs/src/examples/progress-bar/custom-value-text.tsx";
import CustomDownloads from "../../../../../apps/docs/src/examples/progress-bar/customization.tsx";

const meta = preview.meta({ title: "Progress Bar" });

export const Default = meta.story({ render: () => <ReviewSubmission /> });

export const CustomRange = meta.story({ render: () => <FileUpload /> });

export const CustomValueText = meta.story({ render: () => <BirthdayReplies /> });

export const Indeterminate = meta.story({ render: () => <FileConversion /> });

export const Disabled = meta.story({ render: () => <Registration /> });

export const ErrorState = meta.story({ render: () => <RetryUpload /> });

export const LabelingApproaches = meta.story({ render: () => <OtherLabels /> });

export const Customization = meta.story({ render: () => <CustomDownloads /> });

export const Bounds = meta.story({
  render: () => (
    <Stack gap="space60" orientation="vertical">
      <ProgressBar aria-label="Queued" />
      <ProgressBar aria-label="Complete" value={100} />
      <ProgressBar aria-label="Paused with error" disabled hasError value={75} />
      <ProgressBar
        aria-label="Processed files"
        formatOptions={{ style: "decimal" }}
        maxValue={10}
        value={3}
      />
    </Stack>
  ),
});

export const PartStyles = meta.story({
  render: () => (
    <Box maxWidth="size40">
      <ProgressBarLabel
        htmlFor="report"
        valueLabel={
          <Text as="span" fontSize={["fontSize20", "fontSize50"]}>
            65%
          </Text>
        }
      >
        Generating report…
      </ProgressBarLabel>
      <ProgressBar
        backgroundColor="colorBackgroundPrimaryWeakest"
        height={["sizeBase30", "sizeBase40"]}
        id="report"
        value={65}
      >
        <ProgressBarFill
          _hover={{ backgroundColor: "colorBackgroundPrimaryStrongest" }}
          backgroundColor={["colorBackgroundPrimaryStrong", "colorBackgroundPrimaryStronger"]}
          borderRadius="borderRadius0"
        />
      </ProgressBar>
    </Box>
  ),
});
