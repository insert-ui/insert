import { insertConfig } from "./src/styling/panda-config.ts";

export default {
  ...insertConfig(["./src/components/**/*.{ts,tsx}"]),
  // The package must not ship styles that only stories or tests use.
  exclude: ["**/*.{browser,stories,test,types}.{ts,tsx}"],
};
