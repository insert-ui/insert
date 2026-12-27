import config from "./panda.config.ts";
import { removeCss } from "./src/styling/remove-css.ts";

// `panda lib` puts the plugins from panda.config.ts in the published preset, where they would run in
// each app's build. This separate file keeps the plugin in Insert's own build.
export default { ...config, plugins: [removeCss] };
