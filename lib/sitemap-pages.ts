import { execFileSync } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";

export function discoverPages(root: string, origin: string) {
  const dates = new Map<string, string>();
  try {
    // A shallow checkout attributes unchanged files to its boundary commit.
    const history = execFileSync("git", ["log", "--format=:%cs", "--name-only", "--", root], {
      encoding: "utf8", stdio: ["ignore", "pipe", "ignore"],
    });
    let date = "";
    for (const line of history.split("\n")) {
      if (line.startsWith(":")) date = line.slice(1);
      else if (line && !dates.has(line)) dates.set(line, date);
    }
    if (execFileSync("git", ["rev-parse", "--is-shallow-repository"], { encoding: "utf8" }).trim() === "true") dates.clear();
  } catch {
    dates.clear();
  }

  const pages: Record<string, string | null> = {};
  for (const file of readdirSync(root, { recursive: true, encoding: "utf8" })) {
    if (!/(^|[/\\])page\.[jt]sx?$/.test(file)) continue;
    const parts = dirname(file).split(/[/\\]/).filter(p => p !== "." && !/^\([^()]+\)$/.test(p));
    if (parts[0] === "api" || parts.some(p => /^[_@[(]/.test(p))) continue;
    const path = "/" + parts.join("/");
    const source = readFileSync(join(root, file), "utf8");
    if (/\b(?:permanentRedirect|redirect)\s*\(|\b(?:noIndex:\s*true|index:\s*false)\b/.test(source)) continue;
    const canonical = source.match(/(?:constructMetadata\(\{[^}]*?\burl|\bcanonical)\s*:\s*["']([^"']+)["']/)?.[1];
    if (canonical && new URL(canonical, origin).href !== new URL(path, origin).href) continue;
    pages[path] = dates.get(join(root, file).replaceAll("\\", "/")) ?? null;
  }
  return pages;
}
