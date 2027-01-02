import {
  Box,
  ProgressStepComplete,
  ProgressStepCurrent,
  ProgressStepError,
  ProgressStepIncomplete,
  ProgressSteps,
} from "@insert-ui/react";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";
import ButtonsExample from "../../../../../apps/docs/src/examples/progress-steps/buttons.tsx";
import LinksExample from "../../../../../apps/docs/src/examples/progress-steps/links.tsx";
import StaticExample from "../../../../../apps/docs/src/examples/progress-steps/static-steps.tsx";
import VerticalExample from "../../../../../apps/docs/src/examples/progress-steps/vertical-steps.tsx";
import FrenchExample from "../../../../../apps/docs/src/examples/progress-steps/internationalization.tsx";
import ContentExample from "../../../../../apps/docs/src/examples/progress-steps/additional-content.tsx";
import UsageExample from "../../../../../apps/docs/src/examples/progress-steps/usage.tsx";

const meta = preview.meta({ title: "Progress Steps" });

export const Buttons = meta.story({ render: () => <ButtonsExample /> });

export const Links = meta.story({ render: () => <LinksExample /> });

export const StaticSteps = meta.story({ render: () => <StaticExample /> });

export const Vertical = meta.story({ render: () => <VerticalExample /> });

export const Internationalization = meta.story({ render: () => <FrenchExample /> });

export const AdditionalContent = meta.story({ render: () => <ContentExample /> });

export const ExplicitSeparators = meta.story({ render: () => <UsageExample /> });

export const RightToLeft = meta.story({
  render: () => (
    <Box dir="rtl" lang="ar" maxWidth="size30">
      <ProgressSteps aria-label="التسجيل">
        <ProgressStepComplete>إنشاء حساب</ProgressStepComplete>
        <ProgressStepCurrent>تأكيد عنوان البريد الإلكتروني</ProgressStepCurrent>
        <ProgressStepIncomplete>إكمال الملف الشخصي</ProgressStepIncomplete>
      </ProgressSteps>
    </Box>
  ),
});

export const Customization = meta.story({
  render: () => (
    <ProgressSteps element="STEPS" orientation="vertical" padding="space50">
      <ProgressStepComplete
        as="button"
        borderColor="colorBorderPrimary"
        borderStyle="solid"
        borderWidth="borderWidth10"
        element="STEP_COMPLETE"
        onClick={() => document.getElementById("email")?.focus()}
      >
        Previous step
      </ProgressStepComplete>
      <ProgressStepError
        as="a"
        borderColor="colorBorderPrimary"
        borderStyle="solid"
        borderWidth="borderWidth10"
        element="STEP_ERROR"
        href="#email"
        id="email"
      >
        Validate email
      </ProgressStepError>
      <ProgressStepCurrent
        borderColor="colorBorderPrimary"
        borderStyle="solid"
        borderWidth="borderWidth10"
        element="STEP_CURRENT"
      >
        Complete profile
      </ProgressStepCurrent>
      <ProgressStepIncomplete
        borderColor="colorBorderPrimary"
        borderStyle="solid"
        borderWidth="borderWidth10"
        element="STEP_INCOMPLETE"
      >
        Add friends
      </ProgressStepIncomplete>
    </ProgressSteps>
  ),
});
