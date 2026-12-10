import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

export default defineCloudflareConfig({
	// Marketing pages are generated at build time; publish a new build to update them.
	incrementalCache: staticAssetsIncrementalCache,
	enableCacheInterception: true,
});
