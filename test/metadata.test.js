import { createHash } from "node:crypto";
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
  mkdtempSync,
  existsSync,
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

test("only computed, unique hashes may identify additional views", () => {
  const run = {
    ...meta, runner: "tcc-cli", inputHash: digest,
    previewHash: digest, extraViewHashes: ["b".repeat(64)],
  };
  const check = (data) => validateMetadata(data, "example", { recorded: true });
  check(run);
  assert.throws(() => validateMetadata({ ...meta, extraViewHashes: [] }, "example"));
  assert.throws(() => check({ ...run, runner: "private" }));
  for (const extraViewHashes of [
    null, [], [digest], ["demo.webp"], [{ path: "private" }],
    ["b".repeat(64), "b".repeat(64)],
    Array.from("bcdef", (letter) => letter.repeat(64)),
  ]) assert.throws(() => check({ ...run, extraViewHashes }));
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

test("bundling rejects swapped, missing and untracked extra views", (t) => {
  const dir = mkdtempSync(join(tmpdir(), "studio-views-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  const write = (path, content) => writeFileSync(join(dir, path), content);
  const hash = (value) => createHash("sha256").update(value).digest("hex");
  mkdirSync(join(dir, "builtin/demo"), { recursive: true });
  write("builtin/catalog.json", JSON.stringify([item]));
  write("builtin/demo/prompt.md", "prompt");
  write("builtin/demo/preview.webp", "one");
  write("builtin/demo/run.json", JSON.stringify({
    ...meta, inputHash: hash("prompt"), previewHash: hash("one"),
    extraViewHashes: [hash("two"), hash("three")],
  }));
  function rejects(reason) {
    assert.throws(
      () => execFileSync(process.execPath, [resolve("scripts/build.mjs")], {
        cwd: dir, stdio: "pipe",
      }),
      (error) => reason.test(error.stderr.toString()),
    );
    assert.ok(!existsSync(join(dir, "client.js")));
  }
  write("builtin/demo/preview-2.webp", "three");
  rejects(/Untracked or missing preview/);
  write("builtin/demo/preview-3.webp", "two");
  rejects(/Stale preview/);
  write("builtin/demo/preview-4.webp", "extra");
  rejects(/Untracked or missing preview/);
});
