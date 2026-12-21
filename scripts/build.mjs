import { build } from "esbuild";
import { readFileSync as read, existsSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { validateItem, validateMetadata } from "./metadata.mjs";
const json = (path) => JSON.parse(read(path));
const catalog = json("builtin/catalog.json").map((item) => {
  validateItem(item);
  const dir = "builtin/" + item.id;
  const prompt = read(dir + "/prompt.md", "utf8").trimEnd();
  const input = [prompt, item.brief].filter(Boolean).join("\n\n");
  if (!existsSync(dir + "/run.json")) return { ...item, prompt, input };
  const run = json(dir + "/run.json");
  validateMetadata(run, item.id, { recorded: true });
  const bytes = read(dir + "/preview.webp");
  const hash = (value) => createHash("sha256").update(value).digest("hex");
  if (hash(input) !== run.inputHash || hash(bytes) !== run.previewHash)
    throw Error("Stale preview: " + item.id);
  const hashes = run.extraViewHashes ?? [];
  const files = readdirSync(dir).filter((f) => /^preview-.*\.webp$/.test(f));
  if (hashes.length !== files.length)
    throw Error("Untracked or missing preview: " + item.id);
  const extraViews = hashes.map((digest, i) => {
    const view = read(`${dir}/preview-${i + 2}.webp`);
    if (hash(view) !== digest) throw Error("Stale preview: " + item.id);
    return "data:image/webp;base64," + view.toString("base64");
  });
  const video = existsSync(dir + "/clip.mp4") ? read(dir + "/clip.mp4") : null;
  if ((video && hash(video)) !== (run.videoHash ?? null))
    throw Error("Stale video: " + item.id);
  return {
    ...item,
    video: video ? "data:video/mp4;base64," + video.toString("base64") : null,
    prompt,
    input,
    run,
    extraViews,
    image: "data:image/webp;base64," + bytes.toString("base64"),
  };
});
await build({
  entryPoints: ["src/client/index.jsx"],
  bundle: true,
  format: "cjs",
  external: ["react"],
  banner: {
    js: 'window.__ModuleLoader__.load({id:"dsh-prompts-studio",factory(require){const module={exports:{}};',
  },
  footer: { js: "return module.exports;}});" },
  minify: true,
  outfile: "client.js",
  loader: { ".css": "text" },
  define: { CATALOG: JSON.stringify(catalog) },
});
