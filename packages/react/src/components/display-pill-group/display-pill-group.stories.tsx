import { Avatar, DisplayPill, DisplayPillGroup, Icon, Truncate } from "@insert-ui/react";
import IconCalendar from "@tabler/icons-react/icons/IconCalendar";
import preview from "../../../../../apps/storybook/.storybook/preview.tsx";

const meta = preview.meta({ title: "Display Pill Group" });

export const Basic = meta.story({
  render: () => (
    <DisplayPillGroup aria-label="Your favorite sports">
      <DisplayPill href="https://google.com">
        <Icon decorative icon={IconCalendar} size="sizeIcon10" /> Tennis
      </DisplayPill>
      <DisplayPill>Football</DisplayPill>
      <DisplayPill href="#baseball">
        <Avatar
          aria-hidden="true"
          name="Baseball"
          size="sizeIcon10"
          src={new URL("../../../../../apps/docs/public/table/avatar4.png", import.meta.url).href}
        />{" "}
        Baseball
      </DisplayPill>
      <DisplayPill href="#bowling">
        <Avatar aria-hidden="true" name="Bowling" size="sizeIcon10" /> Bowling
      </DisplayPill>
      <DisplayPill>Basketball</DisplayPill>
      <DisplayPill>Soccer</DisplayPill>
    </DisplayPillGroup>
  ),
});

const sports = "Basketball and Volleyball and Swimming and Jumping";

export const OverflowWrapping = meta.story({
  render: () => (
    <DisplayPillGroup aria-label="Your favorite sports" maxWidth="size40">
      <DisplayPill href="#tennis">
        <Icon decorative icon={IconCalendar} size="sizeIcon10" /> Tennis
      </DisplayPill>
      <DisplayPill>Football</DisplayPill>
      <DisplayPill href="#baseball">Baseball</DisplayPill>
      <DisplayPill>Basketball</DisplayPill>
      <DisplayPill>
        <Avatar aria-hidden="true" name="Sports" size="sizeIcon10" />
        <Truncate title={sports}>{sports}</Truncate>
      </DisplayPill>
      <DisplayPill>Soccer</DisplayPill>
    </DisplayPillGroup>
  ),
});

export const Customization = meta.story({
  render: () => (
    <DisplayPillGroup
      aria-label="Your favorite sports"
      gap={["space30", "space40"]}
      margin="space40"
    >
      <DisplayPill
        backgroundColor="colorBackgroundNew"
        color="colorText"
        href="#tennis"
        paddingX="space40"
      >
        <Icon decorative icon={IconCalendar} size="sizeIcon10" /> Tennis
      </DisplayPill>
      {["Football", "Baseball", "Basketball", "Soccer"].map((sport) => (
        <DisplayPill
          backgroundColor="colorBackgroundNew"
          color="colorText"
          key={sport}
          paddingX="space40"
        >
          {sport}
        </DisplayPill>
      ))}
    </DisplayPillGroup>
  ),
});
