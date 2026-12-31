import { AccountPanel } from "./account-panel.tsx";
import accountSource from "./account-panel.tsx?raw";
import { ExampleFrame, ExampleThemePicker, liveExampleSection } from "./example-frame.tsx";

export { liveExampleSection };

export function LiveExample() {
  return (
    <ExampleFrame
      header={<ExampleThemePicker label={liveExampleSection.label} />}
      section={liveExampleSection.id}
      source={accountSource}
    >
      <AccountPanel />
    </ExampleFrame>
  );
}
