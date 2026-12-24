// OpenNext configuration for Cloudflare Workers
// See https://opennext.js.org/cloudflare
import { defineCloudflareConfig } from "@opennextjs/cloudflare";
// import r2IncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache";

export default defineCloudflareConfig({
  // For ISR/incremental caching later, create an R2 bucket and uncomment:
  // incrementalCache: r2IncrementalCache,
});
