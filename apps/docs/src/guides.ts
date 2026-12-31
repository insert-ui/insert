export function collectGuides(files: Record<string, string>) {
  return Object.entries(files)
    .map(([path, source]) => {
      const slug = path.split("/").at(-2);
      const title = /^# (.+)/.exec(source)?.[1]?.trim();

      if (!slug || !path.endsWith(`/${slug}.mdx`) || !title) {
        throw new Error(`Expected <slug>/<slug>.mdx with a leading # Title in ${path}`);
      }

      return { slug, source, title };
    })
    .toSorted((a, b) => a.title.localeCompare(b.title, "en"));
}

export function examplePath(slug: string, section: string) {
  return `./examples/${slug}/${section}.tsx`;
}
