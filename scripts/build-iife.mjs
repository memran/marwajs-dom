import { build } from "esbuild";
import { readFileSync } from "node:fs";
import vm from "node:vm";

await build({
  entryPoints: ["src/browser.ts"],
  bundle: true,
  format: "iife",
  globalName: "marwajs",
  minify: true,
  sourcemap: true,
  target: ["es2020"],
  outfile: "dist/marwajs.iife.js",
});

// Self-check: the bundle runs and exposes the expected globals.
const code = readFileSync("dist/marwajs.iife.js", "utf8");
const ctx = vm.createContext({});
vm.runInContext(code, ctx);
for (const name of ["dom", "make", "store", "net", "enableFx", "ease"]) {
  if (ctx.marwajs?.[name] === undefined)
    throw new Error(`IIFE bundle is missing marwajs.${name}`);
}
console.log("dist/marwajs.iife.js ok");
