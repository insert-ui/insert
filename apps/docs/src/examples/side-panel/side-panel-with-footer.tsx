import {
  Badge,
  Button,
  Heading,
  Radio,
  RadioGroup,
  Separator,
  SidePanel,
  SidePanelBody,
  SidePanelButton,
  SidePanelContainer,
  SidePanelFooter,
  SidePanelHeader,
  SidePanelPushContentWrapper,
} from "@insert-ui/react";
import { useState } from "react";

export default function SidePanelWithFooter() {
  const [isOpen, setIsOpen] = useState(false);
  const [filters, setFilters] = useState<[string, string]>(["Delivered", "Outgoing"]);
  const [draft, setDraft] = useState(filters);

  return (
    <SidePanelContainer
      i18nCloseSidePanelTitle="Close filters"
      isOpen={isOpen}
      setIsOpen={setIsOpen}
    >
      <SidePanel label="More filters">
        <SidePanelHeader>
          <Heading as="h4" marginBottom="space0" variant="heading30">
            More filters
          </Heading>
        </SidePanelHeader>
        <Separator marginY="space0" orientation="horizontal" />
        <SidePanelBody flexDirection="column" gap="space50" paddingTop="space50">
          <RadioGroup
            legend="Status"
            name="status"
            onChange={(status) => setDraft([status, draft[1]])}
            value={draft[0]}
          >
            <Radio value="Delivered">Delivered</Radio>
            <Radio value="Failed">Failed</Radio>
          </RadioGroup>
          <RadioGroup
            legend="Direction"
            name="direction"
            onChange={(direction) => setDraft([draft[0], direction])}
            value={draft[1]}
          >
            <Radio value="Incoming">Incoming</Radio>
            <Radio value="Outgoing">Outgoing</Radio>
          </RadioGroup>
        </SidePanelBody>
        <SidePanelFooter>
          <Button
            onPress={() => {
              setFilters(draft);
              setIsOpen(false);
            }}
          >
            Apply
          </Button>
          <Button onPress={() => setDraft(["", ""])} variant="secondary">
            Clear all
          </Button>
        </SidePanelFooter>
      </SidePanel>
      <SidePanelPushContentWrapper>
        <SidePanelButton onPress={() => setDraft(filters)} size="rounded_small" variant="secondary">
          More filters{" "}
          <Badge as="span" variant="neutral_counter">
            {filters.filter(Boolean).length}
          </Badge>
        </SidePanelButton>
      </SidePanelPushContentWrapper>
    </SidePanelContainer>
  );
}
