export function isExternalUrl(url: string): boolean {
  return /^https?:\S*$/.test(url);
}

export function secureExternalLink(href: string) {
  if (isExternalUrl(href)) {
    return { rel: "noreferrer noopener", target: "_blank" } as const;
  }

  return undefined;
}
