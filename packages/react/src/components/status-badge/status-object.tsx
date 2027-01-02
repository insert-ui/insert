import IconCircle from "@tabler/icons-react/icons/IconCircle";
import IconCircleDotted from "@tabler/icons-react/icons/IconCircleDotted";
import IconCircleFilled from "@tabler/icons-react/icons/IconCircleFilled";
import IconForbidFilled from "@tabler/icons-react/icons/IconForbidFilled";
import IconProgress from "@tabler/icons-react/icons/IconProgress";
import IconSquareFilled from "@tabler/icons-react/icons/IconSquareFilled";
import IconSquareRotatedFilled from "@tabler/icons-react/icons/IconSquareRotatedFilled";
import IconTriangleFilled from "@tabler/icons-react/icons/IconTriangleFilled";
import { Icon } from "../icon/index.ts";

export const StatusObject = {
  ConnectivityAvailable: {
    badgeVariant: "default",
    color: "colorTextSuccess",
    icon: (
      <Icon color="colorTextIconAvailable" decorative icon={IconCircleFilled} size="sizeIcon10" />
    ),
  },
  ConnectivityBusy: {
    badgeVariant: "default",
    color: "colorTextWarning",
    icon: <Icon color="colorTextIconBusy" decorative icon={IconCircleFilled} size="sizeIcon10" />,
  },
  ConnectivityNeutral: {
    badgeVariant: "default",
    color: "colorTextNeutral",
    icon: (
      <Icon color="colorTextIconNeutral" decorative icon={IconCircleFilled} size="sizeIcon10" />
    ),
  },
  ConnectivityOffline: {
    badgeVariant: "decorative10",
    color: "colorTextWeak",
    icon: <Icon color="colorTextIconOffline" decorative icon={IconCircle} size="sizeIcon10" />,
  },
  ConnectivityUnavailable: {
    badgeVariant: "default",
    color: "colorTextError",
    icon: (
      <Icon color="colorTextIconUnavailable" decorative icon={IconCircleFilled} size="sizeIcon10" />
    ),
  },
  ProcessDisabled: {
    badgeVariant: "decorative10",
    color: "colorTextWeak",
    icon: <Icon color="colorTextIcon" decorative icon={IconForbidFilled} size="sizeIcon10" />,
  },
  ProcessDraft: {
    badgeVariant: "decorative10",
    color: "colorTextWeak",
    icon: <Icon color="colorTextIcon" decorative icon={IconCircleDotted} size="sizeIcon10" />,
  },
  ProcessError: {
    badgeVariant: "default",
    color: "colorTextError",
    icon: (
      <Icon
        color="colorTextIconError"
        decorative
        icon={IconSquareRotatedFilled}
        size="sizeIcon10"
      />
    ),
  },
  ProcessInProgress: {
    badgeVariant: "default",
    color: "colorTextNeutral",
    icon: <Icon color="colorTextIconNeutral" decorative icon={IconProgress} size="sizeIcon10" />,
  },
  ProcessNeutral: {
    badgeVariant: "default",
    color: "colorTextNeutral",
    icon: (
      <Icon color="colorTextIconNeutral" decorative icon={IconSquareFilled} size="sizeIcon10" />
    ),
  },
  ProcessSuccess: {
    badgeVariant: "default",
    color: "colorTextSuccess",
    icon: (
      <Icon color="colorTextIconSuccess" decorative icon={IconCircleFilled} size="sizeIcon10" />
    ),
  },
  ProcessWarning: {
    badgeVariant: "default",
    color: "colorTextWarning",
    icon: (
      <Icon color="colorTextIconWarning" decorative icon={IconTriangleFilled} size="sizeIcon10" />
    ),
  },
} as const;

export type StatusBadgeVariants = keyof typeof StatusObject;

export type StatusBadges = typeof StatusObject;
