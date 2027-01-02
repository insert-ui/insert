import { Box, Icon, Timeline, TimelineItem } from "@insert-ui/react";
import IconPhone from "@tabler/icons-react/icons/IconPhone";
import IconMessage from "@tabler/icons-react/icons/IconMessage";
import IconStar from "@tabler/icons-react/icons/IconStar";
import IconCreditCard from "@tabler/icons-react/icons/IconCreditCard";
import IconUser from "@tabler/icons-react/icons/IconUser";
import IconNotes from "@tabler/icons-react/icons/IconNotes";
import IconMoodHappy from "@tabler/icons-react/icons/IconMoodHappy";
import IconHeadset from "@tabler/icons-react/icons/IconHeadset";
import IconFileText from "@tabler/icons-react/icons/IconFileText";

export default function CollapsibleTimelineContentExample() {
  return (
    <Timeline>
      <TimelineItem
        collapsible
        icon={IconPhone}
        timestamp="Yesterday | 9:11am | 5m 6s"
        title="Inbound call"
      >
        Twilio Platform
      </TimelineItem>
      <TimelineItem
        collapsible
        icon={IconMessage}
        timestamp="August 10, 2024 | 12:38 pm | 15m 34s"
        title="Inbound SMS"
      >
        <Box
          color="colorTextWeak"
          columnGap="space30"
          display="flex"
          flexWrap="wrap"
          fontSize="fontSize20"
          fontWeight="fontWeightMedium"
          lineHeight="lineHeight20"
          rowGap="space30"
        >
          <Box alignItems="center" display="flex" flexWrap="wrap" gap="space30">
            <Icon decorative icon={IconUser} />
            <Box>
              <Box as="span" fontWeight="fontWeightSemibold">
                Agent:{" "}
              </Box>
              Lizbeth Sarvati
            </Box>
          </Box>
          <Box alignItems="center" display="flex" flexWrap="wrap" gap="space30">
            <Icon decorative icon={IconNotes} />
            <Box>
              <Box as="span" fontWeight="fontWeightSemibold">
                Queue:{" "}
              </Box>
              Promo inbounds
            </Box>
          </Box>
          <Box alignItems="center" display="flex" flexWrap="wrap" gap="space30">
            <Box alignItems="center" display="flex" flexWrap="wrap" gap="space30">
              <Icon decorative icon={IconMoodHappy} />
              <Box>
                <Box as="span" fontWeight="fontWeightSemibold">
                  Sentiment:{" "}
                </Box>
                Positive
              </Box>
            </Box>
            <Box alignItems="center" display="flex" flexWrap="wrap" gap="space30">
              <Icon decorative icon={IconHeadset} />
              <Box>
                <Box as="span" fontWeight="fontWeightSemibold">
                  Disposition code:{" "}
                </Box>
                Promo inquiry
              </Box>
            </Box>
          </Box>
          <Box alignItems="center" display="flex" flexWrap="wrap" gap="space30">
            <Icon decorative icon={IconFileText} />
            <Box>
              <Box as="span" fontWeight="fontWeightSemibold">
                Notes:{" "}
              </Box>
              Ana received a $555 promotion on her phone and was interested in learning more about
              it. She was curious if she would be eligible for the promotion by increasing her
              deposits by $5,000 over the next two months. The agent explained that this was
              possible and suggested that she accept the offer through her app.
            </Box>
          </Box>
        </Box>
      </TimelineItem>
      <TimelineItem
        collapsible
        icon={IconStar}
        timestamp="August 10, 2024 | 12:34 pm"
        title="Campaign card viewed"
      >
        <Box
          as="div"
          color="colorTextWeak"
          display="flex"
          flexDirection="column"
          fontSize="fontSize20"
          fontWeight="fontWeightMedium"
          lineHeight="lineHeight20"
          rowGap="space30"
        >
          <Box>
            <Box as="span" fontWeight="fontWeightSemibold">
              Campaign:{" "}
            </Box>
            Earn $555 promotion
          </Box>
          <Box>
            <Box as="span" fontWeight="fontWeightSemibold">
              ID:{" "}
            </Box>
            WB-W-555-PROMO
          </Box>
        </Box>
      </TimelineItem>
      <TimelineItem
        collapsible
        icon={IconCreditCard}
        timestamp="July 20, 2024 | 10:38 pm"
        title="Registered Visa Debit Card"
      >
        Twilio Platform
      </TimelineItem>
    </Timeline>
  );
}
