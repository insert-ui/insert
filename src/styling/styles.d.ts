declare module "insert-styles" {
  export const tokens: Readonly<Record<string, ReadonlyArray<string>>> | undefined;
  export const classes: Readonly<Record<string, [name: string, variable: string]>>;
  export const cssKeys: ReadonlySet<string>;
}
