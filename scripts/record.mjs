import { readFileSync as read, writeFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { validateUsage } from "./usage.mjs";
const [id, folder] = process.argv.slice(2);
const item = JSON.parse(read("builtin/catalog.json")).find(
  (entry) => entry.id === id,
);
if (!item) throw Error("Unknown prompt");
const dir = "builtin/" + id;
const hash = (data) => createHash("sha256").update(data).digest("hex");
const meta = JSON.parse(read(folder + "/metadata.json"));
validateUsage(meta.usage, id);
if (
  !meta.model ||
  !meta.output ||
  !meta.size ||
  !meta.effort ||
  !(meta.skills === null || Array.isArray(meta.skills))
)
  throw Error("Check metadata");
const input = read(folder + "/input");
const prompt = read(dir + "/prompt.md", "utf8").trimEnd();
if (input.toString() !== [prompt, item.brief].filter(Boolean).join("\n\n"))
  throw Error("Input differs from catalog");
const bytes = execFileSync(
  "cwebp",
  ["-quiet", "-q", "91", folder + "/result.png", "-o", "-"],
  { maxBuffer: 16 * 1024 * 1024 },
);
writeFileSync(dir + "/preview.webp", bytes);
if (existsSync(dir + "/clip.mp4"))
  meta.videoHash = hash(read(dir + "/clip.mp4"));
writeFileSync(
  dir + "/run.json",
  JSON.stringify(
    { ...meta, inputHash: hash(input), previewHash: hash(bytes) },
    null,
    2,
  ) + "\n",
);
