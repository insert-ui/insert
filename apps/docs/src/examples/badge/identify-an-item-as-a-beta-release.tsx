import { Badge, Box, Icon, Heading, Paragraph, Card } from "@insert-ui/react";
import IconSparkles from "@tabler/icons-react/icons/IconSparkles";
import { useId, useState } from "react";

export default function IdentifyAnItemAsABetaReleaseExample() {
  const [expanded, setExpanded] = useState(false);
  const id = useId();

  return (
    <Card>
      <Box alignItems="flex-start" columnGap="space40" display="flex" flexWrap="wrap">
        <Heading as="h4" variant="heading40">
          Emergency Calling
        </Heading>
        <Badge
          aria-controls={id}
          aria-expanded={expanded}
          as="button"
          onClick={(event) => event.currentTarget.focus()}
          popoverTarget={id}
          variant="new"
        >
          <Icon decorative icon={IconSparkles} />
          Beta
        </Badge>
        <Box
          as="div"
          backgroundColor="colorBackgroundBody"
          color="colorText"
          id={id}
          maxWidth="size40"
          onToggle={(event) => setExpanded(event.newState === "open")}
          padding="space50"
          popover="auto"
        >
          This product is in beta. We’re still working out the details. Let us know if you find a
          bug.
        </Box>
      </Box>
      <Paragraph>
        Twilio’s Emergency Calling for SIP Trunking routes emergency calls to public safety
        answering points in the US, Canada and the UK.
      </Paragraph>
    </Card>
  );
}
