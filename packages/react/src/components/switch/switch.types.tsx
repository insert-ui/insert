import { Switch, SwitchGroup } from "./index.ts";

declare const required: boolean;

// @ts-expect-error The label must be visible.
<Switch />;

// @ts-expect-error A switch has only two states.
<Switch checked="mixed">Alerts</Switch>;

// @ts-expect-error Choose one source of state.
<Switch checked defaultChecked>
  Alerts
</Switch>;

// @ts-expect-error Translate the required marker.
<Switch required>Alerts</Switch>;

// @ts-expect-error The switch can become required.
<Switch required={required}>Alerts</Switch>;

// @ts-expect-error Translate the group marker.
<SwitchGroup legend="Alerts" name="alerts" required>
  <Switch>SMS</Switch>
</SwitchGroup>;

// @ts-expect-error A group needs a legend.
<SwitchGroup name="alerts">
  <Switch>SMS</Switch>
</SwitchGroup>;
