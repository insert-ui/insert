import config from "./panda.config.ts";
import { removeCssProp } from "./src/styling/remove-css-prop.ts";

// `panda lib` puts the plugins from panda.config.ts in the published preset, where they would run in
// each app's build. This separate file keeps the plugin in Insert's own build.
export default { ...config, plugins: [removeCssProp] };
