import { readFile } from "node:fs/promises";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const prototypePath = fileURLToPath(new URL("../Prototype Screens/code.html", import.meta.url));
const html = await readFile(prototypePath, "utf8");
const inlineScripts = [...html.matchAll(/<script\b(?![^>]*\bsrc\s*=)[^>]*>([\s\S]*?)<\/script>/gi)];

if (inlineScripts.length === 0) {
  throw new Error("No inline JavaScript found in the integrated prototype.");
}

for (const [index, script] of inlineScripts.entries()) {
  new vm.Script(script[1], { filename: `${prototypePath}#inline-${index + 1}` });
}

console.log(`Parsed ${inlineScripts.length} inline script(s) in the integrated prototype.`);
