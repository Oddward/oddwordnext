// Next.js on Windows exports prefetch files as `__next.about/__PAGE__.txt`, but the browser
// requests `__next.about.__PAGE__.txt`. Rename them to match. Does nothing on Linux or macOS.
import { readdir, rename, rm } from "node:fs/promises";
import path from "node:path";

async function listFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true, recursive: true });
  return entries.filter((entry) => entry.isFile()).map((entry) => path.join(entry.parentPath, entry.name));
}

async function flatten(dir) {
  let renamed = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const child = path.join(dir, entry.name);
    if (!entry.name.startsWith("__next.")) {
      renamed += await flatten(child);
      continue;
    }
    for (const file of await listFiles(child)) {
      await rename(file, path.join(dir, path.relative(dir, file).split(path.sep).join(".")));
      renamed += 1;
    }
    await rm(child, { recursive: true });
  }
  return renamed;
}

const renamed = await flatten("out");
if (renamed > 0) console.log(`Renamed ${renamed} prefetch files`);
