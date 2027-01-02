import { useState } from "react";
import { Popover } from "react-aria-components/Popover";
import {
  Badge,
  Box,
  Button,
  ChatLog,
  ChatMessage,
  ChatBubble,
  ChatComposer,
  ChatComposerContainer,
  ChatComposerActionGroup,
  Disclosure,
  DisclosureHeading,
  DisclosurePanel,
  Heading,
  Icon,
  MenuTrigger,
  Menu,
  MenuItem,
  Radio,
  RadioGroup,
  SidePanel,
  SidePanelContainer,
  SidePanelHeader,
  SidePanelBody,
  SidePanelFooter,
  SidePanelHeaderActions,
  SidePanelPushContentWrapper,
  SidePanelButton,
  SidePanelBadgeButton,
  Tab,
  Tabs,
  TabList,
  TabPanels,
  TabPanel,
  useSidePanelState,
} from "@insert-ui/react";
import IconSparkles from "@tabler/icons-react/icons/IconSparkles";
import IconDots from "@tabler/icons-react/icons/IconDots";
import IconSend from "@tabler/icons-react/icons/IconSend";
import IconChevronLeft from "@tabler/icons-react/icons/IconChevronLeft";
import IconChevronRight from "@tabler/icons-react/icons/IconChevronRight";
import { $getRoot } from "lexical";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Side Panel" });

const config = {
  namespace: "assistant",
  onError(error: Error) {
    throw error;
  },
};

function Assistant({ badge = false, insights = false, narrow = false }) {
  const panel = useSidePanelState({ open: true });
  const [draft, setDraft] = useState("");
  const [sent, setSent] = useState("");

  return (
    <SidePanelContainer
      {...panel}
      i18nCloseSidePanelTitle="Close assistant"
      maxWidth={narrow ? "size40" : undefined}
    >
      <SidePanel label="Assistant">
        <SidePanelHeader>
          <Icon decorative icon={IconSparkles} size="sizeIcon50" />
          <Heading as="h2" marginBottom="space0" variant="heading30">
            Assistant
          </Heading>
          <SidePanelHeaderActions>
            <MenuTrigger>
              <Button aria-label="More options" size="reset" variant="secondary_icon">
                <Icon decorative icon={IconDots} size="sizeIcon50" />
              </Button>
              <Popover>
                <Menu aria-label="Conversation">
                  <MenuItem onAction={() => setSent("")}>Clear last question</MenuItem>
                </Menu>
              </Popover>
            </MenuTrigger>
          </SidePanelHeaderActions>
        </SidePanelHeader>
        <SidePanelBody>
          <ChatLog aria-label="Questions about Switch">
            <ChatMessage variant="inbound">
              <ChatBubble>Hello, what can I help you with?</ChatBubble>
            </ChatMessage>
            <ChatMessage variant="outbound">
              <ChatBubble>Can you help me with my user interface?</ChatBubble>
            </ChatMessage>
            <ChatMessage variant="inbound">
              <ChatBubble>Of course! What do you need help with?</ChatBubble>
            </ChatMessage>
            <ChatMessage variant="outbound">
              <ChatBubble>My question is about Switch.</ChatBubble>
            </ChatMessage>
            <ChatMessage variant="inbound">
              <ChatBubble>
                A Switch turns a setting on or off. What would you like to know?
              </ChatBubble>
            </ChatMessage>
            {sent && (
              <ChatMessage variant="outbound">
                <ChatBubble>{sent}</ChatBubble>
              </ChatMessage>
            )}
          </ChatLog>
        </SidePanelBody>
        <SidePanelFooter variant="chat">
          <ChatComposerContainer variant="contained">
            <ChatComposer
              aria-label="Question"
              config={config}
              initialValue="Are switch labels required?"
              maxHeight="size10"
              onChange={(state) => setDraft(state.read(() => $getRoot().getTextContent()))}
            />
            <ChatComposerActionGroup aria-label="Message actions">
              <Button
                aria-label="Send"
                onPress={() => setSent(draft)}
                size="reset"
                variant="primary_icon"
              >
                <Icon decorative icon={IconSend} />
              </Button>
            </ChatComposerActionGroup>
          </ChatComposerContainer>
        </SidePanelFooter>
      </SidePanel>
      <SidePanelPushContentWrapper>
        {insights && (
          <Heading as="h1" variant="heading20">
            Messaging insights
          </Heading>
        )}
        {badge ? (
          <SidePanelBadgeButton variant={insights ? "decorative20" : "neutral"}>
            <Icon decorative icon={IconSparkles} />
            Assistant
          </SidePanelBadgeButton>
        ) : (
          <SidePanelButton aria-label="Toggle assistant" size="icon" variant="secondary">
            <Icon decorative icon={panel.isOpen ? IconChevronRight : IconChevronLeft} />
          </SidePanelButton>
        )}
        {insights && (
          <Tabs>
            <TabList aria-label="Messaging insights">
              <Tab id="overview">Overview</Tab>
              <Tab id="delivery">Delivery</Tab>
              <Tab id="responses">Responses</Tab>
            </TabList>
            <TabPanels>
              <TabPanel id="overview">320 messages sent</TabPanel>
              <TabPanel id="delivery">310 delivered</TabPanel>
              <TabPanel id="responses">42 replies</TabPanel>
            </TabPanels>
          </Tabs>
        )}
      </SidePanelPushContentWrapper>
    </SidePanelContainer>
  );
}

function Filters({ narrow = false }) {
  const panel = useSidePanelState({ open: true });

  const [selected, setSelected] = useState<Record<string, string>>({
    Direction: "Incoming",
    Status: "Delivered",
  });

  const [count, setCount] = useState(2);

  return (
    <SidePanelContainer
      {...panel}
      i18nCloseSidePanelTitle="Close filters"
      maxWidth={narrow ? "size40" : undefined}
    >
      <SidePanel label="More filters">
        <SidePanelHeader>
          <Heading as="h2" marginBottom="space0" variant="heading30">
            More filters
          </Heading>
        </SidePanelHeader>
        <SidePanelBody flexDirection="column" gap="space40">
          {Object.entries({
            Direction: ["Incoming", "Outgoing"],
            Status: ["Delivered", "Failed", "Pending", "Scheduled", "Canceled", "Sent"],
          }).map(([group, items]) => (
            <Disclosure defaultExpanded key={group} variant="contained">
              <DisclosureHeading as="h3" variant="heading50">
                {group}{" "}
                <Badge as="span" size="small" variant="neutral_counter">
                  Selected: {selected[group] ? 1 : 0}
                </Badge>
              </DisclosureHeading>
              <DisclosurePanel>
                <RadioGroup
                  legend={group}
                  name={group}
                  onChange={(value) => setSelected({ ...selected, [group]: value })}
                  value={selected[group] ?? ""}
                >
                  {items.map((item) => (
                    <Radio key={item} value={item}>
                      {item}
                    </Radio>
                  ))}
                </RadioGroup>
                <Button onPress={() => setSelected({ ...selected, [group]: "" })} variant="link">
                  Clear {group}
                </Button>
              </DisclosurePanel>
            </Disclosure>
          ))}
        </SidePanelBody>
        <SidePanelFooter>
          <Button
            onPress={() => {
              setCount(Object.values(selected).filter(Boolean).length);
              panel.setIsOpen(false);
            }}
          >
            Apply
          </Button>
          <Button onPress={() => setSelected({})} variant="secondary">
            Clear all
          </Button>
        </SidePanelFooter>
      </SidePanel>
      <SidePanelPushContentWrapper>
        <SidePanelButton size="rounded_small" variant="secondary">
          More filters{" "}
          <Badge as="span" variant="neutral_counter">
            {count}
          </Badge>
        </SidePanelButton>
      </SidePanelPushContentWrapper>
    </SidePanelContainer>
  );
}

function Example({ custom = false, open = false, spanish = false }) {
  const panel = useSidePanelState({ open });
  const title = spanish ? "Título" : "Assistant";

  return (
    <SidePanelContainer
      {...panel}
      i18nCloseSidePanelTitle={spanish ? "Cerrar panel lateral" : "Close assistant"}
      lang={spanish ? "es" : "en"}
    >
      <SidePanelPushContentWrapper>
        <SidePanelButton>{spanish ? "Probar panel lateral" : "Toggle Side Panel"}</SidePanelButton>
      </SidePanelPushContentWrapper>
      <SidePanel
        backgroundColor={custom ? "colorBackground" : undefined}
        element={custom ? "HELP" : undefined}
        label={title}
      >
        <SidePanelHeader>
          <Heading as="h2" marginBottom="space0" variant="heading30">
            {title}
          </Heading>
        </SidePanelHeader>
        <SidePanelBody
          flexDirection="column"
          paddingX={custom ? "space50" : undefined}
          tabIndex={custom ? 0 : undefined}
        >
          {custom
            ? Array.from({ length: 60 }, (_, i) => (
                <Box as="p" key={i}>
                  Message {i + 1}
                </Box>
              ))
            : spanish
              ? "Contenido del panel lateral."
              : "How can I help you?"}
        </SidePanelBody>
        {custom && (
          <SidePanelFooter justifyContent="flex-end">
            <Button onPress={() => panel.setIsOpen(false)}>Done</Button>
          </SidePanelFooter>
        )}
      </SidePanel>
    </SidePanelContainer>
  );
}

export const Default = meta.story({ render: () => <Assistant /> });

export const Basic = meta.story({ render: () => <Example open /> });

export const InitiallyClosed = meta.story({ render: () => <Example /> });

export const AI = meta.story({ render: () => <Assistant badge /> });

export const AIMobile = meta.story({ render: () => <Assistant narrow /> });

export const Filter = meta.story({ render: () => <Filters /> });

export const FilterMobile = meta.story({ render: () => <Filters narrow /> });

export const Internationalization = meta.story({ render: () => <Example open spanish /> });

export const Composed = meta.story({ render: () => <Assistant badge insights /> });

export const ComposedMobile = meta.story({ render: () => <Assistant badge insights narrow /> });

export const Customized = meta.story({ render: () => <Example custom open /> });
