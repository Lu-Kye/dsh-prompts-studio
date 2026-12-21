import React, { useState, useRef } from "react";
import css from "./studio.css";

const items = CATALOG.sort((a, b) => Number(!!b.run) - Number(!!a.run));
const id = "dsh-prompts-studio";
const title = () => "Prompts Studio";
export const inject = ["slots", "sidebarRightTabs"];
export function apply(ctx) {
  ctx.effect(() =>
    ctx.sidebarRightTabs.register({
      id,
      kind: id,
      title,
      keepMounted: true,
      guide: [
        { id, order: 45, title, description: () => "设计、游戏与动效提示词" },
      ],
    }),
  );
  const name = "sidebar.right.pane.tab";
  ctx.effect(() =>
    ctx.slots.inject(name, () => ctx.slots.register({ name, key: id }, Studio)),
  );
}

const paths = {
  photos: "M5 5h16v13H5z M2 8v13h15 M6 16l4-5 3 3 3-4 5 6 M10 8h.1",
  stack: "M3 8l9-5 9 5-9 5z M3 12l9 5 9-5 M3 16l9 5 9-5",
  search: "M16 16l5 5 M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",
  list: "M4 5h2v2H4z M10 6h10 M4 11h2v2H4z M10 12h10 M4 17h2v2H4z M10 18h10",
  grid: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
  bookmark: "M5 4q0-1 1-1h12q1 0 1 1v17l-7-5-7 5z",
  expand: "M4 10V4h6 M14 4h6v6 M20 14v6h-6 M10 20H4v-6",
  play: "M6 3l14 9-14 9z",
  back: "M20 12H4m7-7-7 7 7 7",
  copy: "M9 9h11v12H9z M5 16H3V3h11v2",
  insert: "M20 5v10H4m6-6-6 6 6 6",
};
function Icon({ name, size = 17, filled = false }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}

function skillNames(run) {
  return run?.skills?.join("、") || (run?.skills ? "未使用" : "未记录");
}

const count = new Intl.NumberFormat("zh-CN");
function tokenTotal(usage) {
  return usage
    ? count.format(usage.inputTokens + usage.outputTokens)
    : "未记录";
}

function batchLabel(usage) {
  return usage?.batchSize > 1 ? `${usage.batchSize} 件合计` : "";
}

function RunSummary({ run }) {
  const usage = run?.usage;
  const batch = batchLabel(usage);
  return (
    <span className="ps-run">
      <span className="ps-facts" data-batch={!!batch}>
        <span className="ps-key">模型</span>
        <span>{run?.model || "未记录"}</span>
        <span className="ps-key">Skills</span>
        <span className="ps-skills">{skillNames(run)}</span>
        <span className="ps-usage">
          <span className="ps-key">Tokens</span>
          <span className="ps-total">{tokenTotal(usage)}</span>
          {batch && <span className="ps-batch">{batch}</span>}
        </span>
      </span>
    </span>
  );
}

function Studio({ inputActions }) {
  const [compact, setCompact] = useState(false);
  const list = useRef();
  const changeFilter = (c) => {
    select(c);
    list.current.scrollTop = 0;
  };

  const [q, search] = useState("");
  const [filter, select] = useState("全部");
  const [item, open] = useState(null);
  const [edits, save] = useState({});
  const [fav, setFav] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(id));
      return Array.isArray(stored) ? stored : [];
    } catch {
      return [];
    }
  });
  function star(key) {
    const next = fav.includes(key)
      ? fav.filter((k) => k !== key)
      : [...fav, key];
    setFav(next);
    try {
      localStorage.setItem(id, JSON.stringify(next));
    } catch {}
  }
  const results = items.filter(
    (x) =>
      (filter === "全部" ||
        filter === x.category ||
        (filter === "收藏" && fav.includes(x.id))) &&
      [x.title, ...x.tags, x.prompt, x.brief, x.run?.model, x.run?.runner]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  return (
    <section className="ps-lib">
      <style>{css}</style>
      <div hidden={!!item} className="ps-browser">
        <div className="ps-tools">
          <header>
            <span className="ps-logo">
              <Icon name="stack" size={20} />
            </span>
            <b>Prompts Studio</b>
            <small>
              {results.length} / {items.length}
            </small>
            <button
              aria-label={compact ? "网格视图" : "列表视图"}
              title={compact ? "网格视图" : "列表视图"}
              onClick={() => setCompact(!compact)}
            >
              <Icon name={compact ? "grid" : "list"} size={19} />
            </button>
          </header>
          <label className="ps-search">
            <Icon name="search" />
            <input
              type="search"
              aria-label="搜索提示词"
              placeholder="搜索标题、风格词或提示词"
              value={q}
              onChange={(e) => {
                search(e.target.value);
                list.current.scrollTop = 0;
              }}
            />
          </label>
          <nav aria-label="分类">
            {["全部", "游戏", "UI", "动效", "设计", "生图", "收藏"].map((c) => (
              <button
                key={c}
                aria-pressed={filter === c}
                onClick={() => changeFilter(c)}
              >
                {c === "收藏" && (
                  <Icon name="bookmark" size={14} filled={filter === c} />
                )}
                {c}
              </button>
            ))}
          </nav>
        </div>
        <div ref={list} className="ps-scroll">
          {!results.length && (
            <div className="ps-empty">
              <Icon
                name={filter === "收藏" ? "bookmark" : "search"}
                size={28}
              />
              <p>
                {filter === "收藏" && !fav.length
                  ? "点击作品旁的书签，保存到这里"
                  : "没有找到匹配的提示词"}
              </p>
              <button
                onClick={() => {
                  search("");
                  changeFilter("全部");
                }}
              >
                查看全部作品
              </button>
            </div>
          )}
          <div className={compact ? "ps-list" : "ps-grid"}>
            {results.map((x) => (
              <article key={x.id}>
                <button className="ps-entry" onClick={() => open(x)}>
                  <span className="ps-cover">
                    {x.image && (
                      <img
                        alt=""
                        src={x.image}
                        loading="lazy"
                        style={
                          compact
                            ? undefined
                            : {
                                aspectRatio: Math.min(
                                  1.6,
                                  x.run.size
                                    .split("×")
                                    .map(Number)
                                    .reduce((w, h) => w / h),
                                ),
                              }
                        }
                      />
                    )}
                    {x.extraViews?.length > 0 && (
                      <span className="ps-play">
                        <Icon name="photos" size={13} />
                        {x.extraViews.length + 1} 张
                      </span>
                    )}
                    {x.video && (
                      <span className="ps-play">
                        <Icon name="play" size={12} filled />
                        实录
                      </span>
                    )}
                  </span>
                  <span className="ps-label">
                    <strong>{x.title}</strong>
                    <small>
                      {x.category}　{x.tags.slice(0, 2).join(" · ")}
                    </small>
                  </span>
                  <RunSummary run={x.run} />
                </button>
                <button
                  className="ps-star"
                  aria-label={"收藏" + x.title}
                  aria-pressed={fav.includes(x.id)}
                  onClick={() => star(x.id)}
                >
                  <Icon name="bookmark" filled={fav.includes(x.id)} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
      {item && (
        <Detail
          x={item}
          close={() => open(null)}
          input={inputActions}
          text={edits[item.id] ?? item.input}
          edit={(v) => save({ ...edits, [item.id]: v })}
        />
      )}
    </section>
  );
}

function Detail({ x, close, text, edit, input }) {
  const [notice, say] = useState("");
  const [field, setField] = useState(null);
  const area = useRef();
  const dialog = useRef();
  const [playing, play] = useState(false);
  const [view, selectView] = useState(0);
  const views = [x.image, ...(x.extraViews ?? [])];
  function switchView(event) {
    if (views.length < 2) return;
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const step = event.key === "ArrowLeft" ? -1 : 1;
    selectView((index) => (index + step + views.length) % views.length);
  }
  const thumbnails = views.length > 1 && (
    <div className="ps-views" role="group" aria-label="预览视角">
      {views.map((src, i) => (
        <button
          key={i}
          aria-label={`第 ${i + 1} 张预览`}
          aria-pressed={view === i}
          onClick={() => selectView(i)}
        >
          <img src={src} alt="" />
        </button>
      ))}
    </div>
  );
  function locate(word) {
    const start = text.toLowerCase().indexOf(word.toLowerCase());
    if (start < 0) return say("当前文本中没有该词");
    area.current.focus();
    area.current.setSelectionRange(start, start + word.length);
    area.current.scrollTop = (area.current.scrollHeight * start) / text.length;
  }
  function insert() {
    try {
      const span = input.captureInsertion();
      if (input.insertText(text, { ...span, start: span.end }))
        return say("已插入草稿");
    } catch {}
    say("当前草稿不可用，请复制提示词");
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      say("已复制");
    } catch {
      area.current.select();
      say("请使用系统快捷键复制");
    }
  }
  const run = x.run;
  const usage = run?.usage;
  const placeholders = [...new Set(x.prompt.match(/\[[^\]\n]{1,60}\]/g) ?? [])];
  function fill(event) {
    event.preventDefault();
    const value = event.currentTarget.elements.valueInput.value.trim();
    if (!value) return;
    let next = text.replaceAll(field, () => value);
    if (field === "[城市名称]") next = next.replace("城市名称为杭州，", "");
    edit(next);
    setField(null);
    say("参数已更新，请核对文末补充");
  }
  return (
    <div className="ps-detail">
      <header className="ps-head">
        <button onClick={close}>
          <Icon name="back" />
          返回
        </button>
        {x.source === "reference" ? (
          <small>参考截图 · 独立改写</small>
        ) : x.source ? (
          <a target="_blank" rel="noreferrer" href={x.source}>
            归藏原文 ↗
          </a>
        ) : (
          <small>Studio 原创</small>
        )}
      </header>
      <div className="ps-scroll">
        <h2>{x.title}</h2>
        {run && (
          <>
            {playing ? (
              <video
                className="ps-video"
                src={x.video}
                controls
                autoPlay
                muted
                playsInline
                loop
              />
            ) : (
              <button
                className="ps-preview"
                onClick={() => dialog.current.showModal()}
                onKeyDown={switchView}
              >
                <img alt="放大预览" src={views[view]} />
                <span>
                  <Icon name="expand" />
                </span>
              </button>
            )}
            {x.video && (
              <button className="ps-toggle" onClick={() => play(!playing)}>
                <Icon name={playing ? "grid" : "play"} size={14} />
                {playing ? "查看静帧" : "播放特效实录"}
              </button>
            )}
            {!playing && thumbnails}
            <dialog
              ref={dialog}
              aria-label={x.title + " 大图预览"}
              onKeyDown={switchView}
              onClick={(event) => {
                if (!event.target.closest("button")) dialog.current.close();
              }}
            >
              <img alt={`${x.title} · ${view + 1}/${views.length}`} src={views[view]} />
              {thumbnails}
            </dialog>
            <dl>
              <dt>生成模型</dt>
              <dd>
                {run.runner ?? "Codex"} · {run.model} · {run.effort}
              </dd>
              <dt>Skills</dt>
              <dd>{skillNames(run)}</dd>
              <dt>Tokens</dt>
              <dd className="ps-breakdown">
                {tokenTotal(usage)}
                {usage && run.runner === "tcc-cli" && (
                  <small>仅统计店铺脚本的 {run.model} 用量，含工具调用的上下文。</small>
                )}
                {usage?.batchSize > 1 && (
                  <span>（{batchLabel(usage)}，无单件统计）</span>
                )}
                {usage && (
                  <small>
                    输入 {count.format(usage.inputTokens)}
                    {usage.cachedInputTokens != null &&
                      `（含缓存命中 ${count.format(usage.cachedInputTokens)}）`}
                    {" + 输出 "}{count.format(usage.outputTokens)}
                  </small>
                )}
              </dd>
              <dt>输出</dt>
              <dd>
                {run.output} · {run.size}
              </dd>
            </dl>
            {text !== x.input && <small>预览对应初始文本</small>}
          </>
        )}
        <nav aria-label="定位风格词">
          {x.tags.map((t) => (
            <button key={t} onClick={() => locate(t)}>
              {t}
            </button>
          ))}
        </nav>
        <header>
          <b>提示词</b>
          <button
            onClick={() => {
              edit(x.input);
              say("");
            }}
          >
            恢复默认
          </button>
        </header>
        {x.source === "reference" && (
          <p className="ps-reference">
            灵感来自用户提供的截图。预览按截图中的提示词制作，以下为独立改写版。
          </p>
        )}
        {x.brief && text !== x.prompt && (
          <small>
            末尾已附执行补充　
            <button
              onClick={() => {
                edit(x.prompt);
                say(x.source === "reference" ? "已切换为正文" : "已切换为原文");
              }}
            >
              {x.source === "reference" ? "仅用正文" : "仅用原文"}
            </button>
          </small>
        )}
        {placeholders.some((k) => text.includes(k)) && (
          <nav aria-label="替换参数">
            {placeholders
              .filter((k) => text.includes(k))
              .map((k) => (
                <button key={k} onClick={() => setField(k)}>
                  填写 {k.slice(1, -1).split("，")[0]}
                </button>
              ))}
          </nav>
        )}
        {field && text.includes(field) && (
          <form onSubmit={fill} key={field}>
            <input
              name="valueInput"
              autoFocus
              required
              placeholder={field}
              aria-label={field}
            />
            <button type="button" onClick={() => setField(null)}>
              取消
            </button>
            <button className="ps-primary">替换</button>
          </form>
        )}
        <textarea
          ref={area}
          aria-label="提示词"
          value={text}
          onChange={(e) => {
            edit(e.target.value);
            say("");
          }}
        />
      </div>
      <footer>
        <small role="status">{notice}</small>
        <button disabled={!text.trim()} onClick={copy}>
          <Icon name="copy" size={15} />
          复制
        </button>
        <button disabled={!text.trim()} className="ps-primary" onClick={insert}>
          <Icon name="insert" size={15} />
          插入草稿
        </button>
      </footer>
    </div>
  );
}
