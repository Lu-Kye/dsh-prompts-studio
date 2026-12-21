import { readFileSync as read, writeFileSync, existsSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { validateItem, validateMetadata, maxViews } from "./metadata.mjs";
const [id, folder] = process.argv.slice(2);
const item = JSON.parse(read("builtin/catalog.json")).find(
  (entry) => entry.id === id,
);
if (!item) throw Error("Unknown prompt");
validateItem(item);
const dir = "builtin/" + id;
const hash = (data) => createHash("sha256").update(data).digest("hex");
const meta = JSON.parse(read(folder + "/metadata.json"));
validateMetadata(meta, id);
const input = read(folder + "/input");
const prompt = read(dir + "/prompt.md", "utf8").trimEnd();
if (input.toString() !== [prompt, item.brief].filter(Boolean).join("\n\n"))
  throw Error("Input differs from catalog");
const count = readdirSync(folder).filter((f) => /^result-.*\.png$/.test(f)).length + 1;
if (count > maxViews) throw Error("Too many preview images");
const views = Array.from({ length: count }, (_, i) => {
  const suffix = i ? "-" + (i + 1) : "";
  const bytes = execFileSync(
    "cwebp",
    ["-quiet", "-q", "91", folder + "/result" + suffix + ".png", "-o", "-"],
    { maxBuffer: 16 * 1024 * 1024 },
  );
  return { path: dir + "/preview" + suffix + ".webp", bytes, hash: hash(bytes) };
});
if (count > 1) meta.extraViewHashes = views.slice(1).map((view) => view.hash);
if (existsSync(dir + "/clip.mp4"))
  meta.videoHash = hash(read(dir + "/clip.mp4"));
const run = { ...meta, inputHash: hash(input), previewHash: views[0].hash };
validateMetadata(run, id, { recorded: true });
for (const { path, bytes } of views) writeFileSync(path, bytes);
writeFileSync(dir + "/run.json", JSON.stringify(run, null, 2) + "\n");
