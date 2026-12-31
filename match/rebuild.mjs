import { build } from "esbuild";
import { readFileSync } from "node:fs";
const license = readFileSync("node_modules/three/LICENSE", "utf8");
await build({
  entryPoints: ["client.js"],
  bundle: true,
  minify: true,
  banner: { js: "/*" + license + "*/" },
  outfile: "site/match.js",
});
