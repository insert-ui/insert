import { HelpText, Label, Option, OptionGroup, Select } from "@insert-ui/react";
import { useId } from "react";

export default function SelectWithOptionGroupsExample() {
  const id = useId();

  return (
    <>
      <Label htmlFor={id + "-option_group_demo"} required>
        Product offering
      </Label>
      <Select aria-describedby={id + "-help0"} id={id + "-option_group_demo"} required>
        <OptionGroup label="SMS">
          <Option value="geomatch">Area-code geomatch</Option>
          <Option value="channels">Channels</Option>
          <Option value="short-codes">Short codes</Option>
        </OptionGroup>
        <OptionGroup label="Voice">
          <Option value="conference">Conference</Option>
          <Option value="recording">Recordings</Option>
          <Option value="tts">Text to Speech</Option>
        </OptionGroup>
        <OptionGroup label="Video">
          <Option value="hipaa">HIPAA eligibility</Option>
          <Option value="p2p">Peer to peer</Option>
          <Option value="recordings">Recordings</Option>
        </OptionGroup>
      </Select>
      <HelpText id={id + "-help0"}>Select a product to learn more.</HelpText>
    </>
  );
}
