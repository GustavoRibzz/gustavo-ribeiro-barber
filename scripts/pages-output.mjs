// Cloudflare Pages only (it sets CF_PAGES=1 during builds): leaves just the static site in
// dist/, so the Pages output directory can be "dist". Other builds keep dist/ untouched.
import { existsSync, renameSync, rmSync } from "node:fs";

if (process.env.CF_PAGES === "1") {
  if (!existsSync("dist/client/index.html")) {
    console.error("pages-output: dist/client/index.html not found; the static page was not built.");
    process.exit(1);
  }
  rmSync(".pages-static", { recursive: true, force: true });
  renameSync("dist/client", ".pages-static");
  rmSync("dist", { recursive: true, force: true });
  renameSync(".pages-static", "dist");
  console.log("pages-output: static site ready in dist/");
}
