import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
const read = (path) => readFileSync(path, "utf8");
const items = JSON.parse(read("builtin/catalog.json"));
test("23 attributed or original prompts with searchable verbatim tags", () => {
  assert.equal(new Set(items.map((x) => x.id)).size, 23);
  assert.equal(items.filter((x) => x.category === "生图").length, 4);
  for (const x of items) {
    if (!x.source) assert.ok(["summon", "nova", "forge"].includes(x.id));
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
  assert.equal(html.match(/class="ps-entry"/g).length, 23);
  assert.ok(html.includes("Octane Render"));
  cleanup.reverse().forEach((fn) => fn());
  assert.equal(body, null);
  assert.equal(type, null);
});

test("all previews have a run record and all three original effects have video", () => {
  for (const x of items) {
    const dir = "builtin/" + x.id;
    const run = JSON.parse(read(dir + "/run.json"));
    assert.equal(run.model, "gpt-6.3-astra");
    assert.equal(run.effort, "medium");
    assert.ok(Array.isArray(run.skills));
    assert.equal(!!run.videoHash, !x.source);
    if (x.category !== "生图")
      assert.ok(read(dir + "/index.html").length > 1000);
  }
});
