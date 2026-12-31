import pages from "./pages.json";
export { pages };
export type GuideData = (typeof pages)[number];
export function getGuide(path: string) {
  const page = pages.find((p) => p.path === path);
  if (!page) throw new Error("Missing guide " + path);
  return page;
}
