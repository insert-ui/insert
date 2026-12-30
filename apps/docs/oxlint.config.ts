import config from "@sitaggart/lint-config/oxlint";

// The shared config ignores src/routeTree.gen.ts beside the config file. Oxlint reads options from
// the root config only.
export default { ...config, options: undefined };
