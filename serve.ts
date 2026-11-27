// Tiny static server for local testing only (not part of the entry).
// Serves app/ at http://localhost:8080 — open that URL in a browser.
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "app");
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json" };

createServer((req, res) => {
  const path = req.url.split("?")[0].split("#")[0] || "/";
  const file = join(root, path === "/" ? "index.html" : path);
  if (!existsSync(file) || !file.startsWith(root)) { res.writeHead(404); res.end("not found"); return; }
  res.writeHead(200, { "content-type": types[extname(file)] ?? "application/octet-stream" });
  res.end(readFileSync(file));
}).listen(8080, () => console.log("http://localhost:8080"));
