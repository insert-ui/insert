import { createContext, use } from "react";

export type ThemeName = "dark" | "forest" | "light";

interface ExampleTheme {
  selectTheme: (theme: ThemeName) => void;
  theme: ThemeName;
}

export const ExampleThemeContext = createContext<ExampleTheme | null>(null);

export function useExampleTheme(): ExampleTheme {
  const exampleTheme = use(ExampleThemeContext);

  if (!exampleTheme) {
    throw new Error("useExampleTheme needs ExampleThemeContext from the root route");
  }

  return exampleTheme;
}
