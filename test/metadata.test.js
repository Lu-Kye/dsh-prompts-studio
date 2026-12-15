import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  mkdtempSync,
  mkdirSync,
  writeFileSync,
  rmSync,
  readFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { resolve, join } from "node:path";
import { validateItem, validateMetadata } from "../scripts/metadata.mjs";

const meta = {
  model: "demo-1",
  effort: "medium",
  skills: null,
  output: "HTML / SVG · Chrome 截图",
  size: "1440 × 900",
};
const item = {
  id: "demo",
  title: "Demo",
  category: "UI",
  tags: ["UI"],
  source: null,
  brief: "",
};
const usage = { inputTokens: 1, outputTokens: 2, batchSize: 1 };
const digest = "a".repeat(64);

test("allow only public fields, including nested values and computed hashes", () => {
  validateItem(item);
  validateMetadata(meta, "demo");
  validateMetadata({ ...meta, usage, skills: ["imagegen"] }, "demo");
  const run = { ...meta, inputHash: digest, previewHash: digest };
  validateMetadata(run, "demo", { recorded: true });
  assert.throws(() => validateMetadata(run, "demo"));
  assert.throws(() =>
    validateMetadata({ ...run, videoHash: "private" }, "demo", {
      recorded: true,
    }),
  );
  for (const extra of [
    { skills: [{}] },
    { model: ["model"] },
    { skills: ["../private"] },
    { effort: {} },
    { size: 42 },
    { output: "file:///private/path" },
    { output: "note\nmore" },
    { output: { extra: true } },
    JSON.parse('{"__proto__":{"extra":true}}'),
  ])
    assert.throws(() => validateMetadata({ ...meta, ...extra }, "demo"));
  assert.throws(() => validateItem({ ...item, debug: true }));
  assert.throws(() => validateItem({ ...item, tags: [{ extra: true }] }));
});

test("record and build both reject extra fields before writing public files", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "studio-test-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const write = (path, data) =>
    writeFileSync(join(dir, path), JSON.stringify(data));
  mkdirSync(join(dir, "builtin/demo"), { recursive: true });
  write("builtin/catalog.json", [item]);
  write("builtin/demo/prompt.md", "demo");
  write("builtin/demo/preview.webp", "unchanged");
  write("client.js", "unchanged");
  for (const extra of [
    { canary: true },
    { usage: { ...usage, canary: true } },
  ]) {
    for (const name of ["record", "build"]) {
      if (name === "record") write("metadata.json", { ...meta, ...extra });
      else
        write("builtin/demo/run.json", {
          ...meta,
          ...extra,
          inputHash: digest,
          previewHash: digest,
        });
      assert.throws(
        () =>
          execFileSync(
            process.execPath,
            [resolve("scripts/" + name + ".mjs"), "demo", dir],
            { cwd: dir, stdio: "pipe" },
          ),
        (error) => {
          assert.match(
            error.stderr.toString(),
            /Unexpected (metadata|usage) fields/,
          );
          assert.doesNotMatch(error.stderr.toString(), /canary/);
          return true;
        },
      );
    }
  }
  for (const file of ["client.js", "builtin/demo/preview.webp"])
    assert.equal(readFileSync(join(dir, file), "utf8"), '"unchanged"');
});
