export function campaignHref(href: string, search: string): string {
  if (!href.startsWith("/") || href.startsWith("//"))
    return href;
  const current = new URLSearchParams(search);
  const destination = new URL(href, "https://ovelah.com");
  let changed = false;
  for (const key of ["utm_source", "utm_medium", "utm_campaign"]) {
    const value = current.get(key)?.trim().slice(0, 120);
    if (value && !destination.searchParams.has(key)) {
      destination.searchParams.set(key, value);
      changed = true;
    }
  }
  return changed ? destination.pathname + destination.search + destination.hash : href;
}
