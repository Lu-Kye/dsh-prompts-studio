import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { validateUsage } from "../scripts/usage.mjs";
const read = (path) => readFileSync(path, "utf8");
const items = JSON.parse(read("builtin/catalog.json"));
const effects = ["summon", "nova", "forge"];
const studio = [
  ...effects,
  "ticket",
  "screen",
  "profile",
  "loop",
  "sketch",
  "jelly",
];
function readRun(id) {
  const file = `builtin/${id}/run.json`;
  return existsSync(file) ? JSON.parse(read(file)) : null;
}
test("24 prompts with provenance and searchable verbatim tags", () => {
  assert.equal(new Set(items.map((x) => x.id)).size, 24);
  assert.equal(items.filter((x) => x.category === "生图").length, 4);
  for (const x of items) {
    if (studio.includes(x.id)) assert.equal(x.source, null);
    else if (x.id === "raincorner") assert.equal(x.source, "reference");
    else
      assert.match(
        x.source,
        /^https:\/\/github.com\/op7418\/guizang-s-prompt\/blob\/[a-f0-9]{40}\//,
      );
    const prompt = read("builtin/" + x.id + "/prompt.md").toLowerCase();
    for (const t of x.tags) assert.ok(prompt.includes(t.toLowerCase()), t);
  }
});
test("browser factory registers the DSH tab, renders gallery and disposes", () => {
  let type, body, loaded;
  const cleanup = [];
  const slots = {
    inject: (name, cb) => cb(),
    register: (spec, component) => {
      assert.equal(spec.key, type.id);
      assert.equal(spec.name, "sidebar.right.pane.tab");
      body = component;
      return () => {
        body = null;
      };
    },
  };
  runInNewContext(read("client.js"), {
    window: {
      __ModuleLoader__: {
        load: (x) => {
          loaded = x;
        },
      },
    },
  });
  const plugin = loaded.factory((name) => {
    assert.equal(name, "react");
    return React;
  });
  plugin.apply({
    slots,
    effect: (fn) => cleanup.push(fn()),
    sidebarRightTabs: {
      register: (t) => {
        type = t;
        return () => {
          type = null;
        };
      },
    },
  });
  assert.equal(loaded.id, type.id);
  const html = renderToStaticMarkup(React.createElement(body));
  assert.equal(html.match(/class="ps-entry"/g).length, 24);
  assert.ok(html.includes("Octane Render"));
  const cards = html.split("<article>").slice(1);
  const sorted = items.toSorted(
    (a, b) => Number(!!readRun(b.id)) - Number(!!readRun(a.id)),
  );
  assert.equal(cards.length, items.length);
  for (const [i, item] of sorted.entries()) {
    const run = readRun(item.id);
    const text = cards[i].split("</article>")[0].replace(/<[^>]+>/g, "");
    assert.ok(text.includes(item.title));
    assert.ok(text.includes("模型" + (run?.model ?? "未记录")));
    const skills =
      run?.skills == null ? "未记录" : run.skills.join("、") || "未使用";
    assert.ok(text.includes("Skills" + skills));
    if (!run?.usage) {
      assert.ok(text.includes("Tokens未记录"));
      continue;
    }
    const { inputTokens, outputTokens, batchSize } = run.usage;
    const total = (inputTokens + outputTokens).toLocaleString("zh-CN");
    assert.ok(text.includes("Tokens" + total));
    if (batchSize > 1) assert.ok(text.includes(batchSize + " 件合计"));
    else assert.ok(!text.includes("件合计"));
  }
  cleanup.reverse().forEach((fn) => fn());
  assert.equal(body, null);
  assert.equal(type, null);
});

test("token records distinguish unknown usage, single runs and shared runs", () => {
  const single = { inputTokens: 12, outputTokens: 3, batchSize: 1 };
  validateUsage(undefined, "unknown");
  validateUsage(single, "single");
  validateUsage({ ...single, batchSize: 3, cachedInputTokens: 12 }, "batch");
  for (const invalid of [
    { outputTokens: -1 },
    { inputTokens: "12" },
    { cachedInputTokens: 13 },
    { batchSize: undefined },
    { batchSize: 0 },
    { batchSize: 1.5 },
  ]) {
    assert.throws(
      () => validateUsage({ ...single, ...invalid }, "bad"),
      /Invalid generation usage/,
    );
  }
});

test("all previews have a run record and all three original effects have video", () => {
  for (const x of items) {
    const dir = "builtin/" + x.id;
    const run = readRun(x.id);
    assert.equal(existsSync(dir + "/preview.webp"), !!run);
    assert.equal(!!run?.videoHash, effects.includes(x.id));
    if (!run) continue;
    if (x.category !== "生图" && x.id !== "raincorner")
      assert.ok(read(dir + "/index.html").length > 1000);
  }
});

test("rainy corner includes distinct Tuanjie Play Mode views in the bundle", () => {
  const run = readRun("raincorner");
  assert.equal(run.runner, "tcc-cli");
  assert.equal(run.model, "codely-core");
  assert.match(run.output, /Play Mode/);
  assert.ok(run.extraViewHashes.length >= 2);
  const client = read("client.js");
  for (let i = 0; i <= run.extraViewHashes.length; i++) {
    const suffix = i ? "-" + (i + 1) : "";
    const bytes = readFileSync(`builtin/raincorner/preview${suffix}.webp`);
    assert.equal(bytes.toString("ascii", 8, 12), "WEBP");
    assert.ok(client.includes(bytes.toString("base64")));
  }
});

test("new Studio templates are self-contained and explicitly label mock data", () => {
  const samples = new Map([
    ["profile", "虚构角色示例"],
    ["screen", "示例数据"],
    ["ticket", "演示票 · 不可入场"],
    ["loop", "光的回声"],
    ["sketch", "三角形面积"],
  ]);
  for (const [id, label] of samples) {
    const html = read(`builtin/${id}/index.html`);
    const prompt = read(`builtin/${id}/prompt.md`);
    assert.ok(html.includes(label));
    assert.doesNotMatch(html + prompt, /®|guizang|followers/i);
    assert.doesNotMatch(html, /(?:src|href)=["']https?:/);
  }
  for (const id of studio) assert.equal(readRun(id).usage.batchSize, 1);
});
