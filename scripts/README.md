# 制作预览

1. 新建临时目录，在 input 文件写入 prompt.md 去除末尾空白后的正文。若有 brief，追加两个换行和 brief，文件末尾不额外换行。
2. 本批使用 Codex CLI 0.177.4，通过 `codex exec -m gpt-6.3-astra -c 'model_reasoning_effort="medium"'` 制作。首批三个代码作品共用一次会话，约定离线、自包含、原生 JS 可替代外部依赖，以效果预览为目标。四个生图示例分别调用内置 image_gen。记录实际技能，不将实现技术当作技能。
3. 对本地 HTML 使用 Chrome 截图，视口参见 run.json。宝箱可用 `?preview=1` 定位展示帧。生图作品保留原始输出作为 result.png，代码作品的截图也命名为 result.png。肉眼检查布局、素材和字体。
4. 在临时目录写 metadata.json，字段参见下方公开字段白名单。运行 `node scripts/record.mjs <id> <临时目录>`，需要安装 cwebp。该命令压缩 WebP 并生成记录。不要提交原始日志、凭据或个人路径。
5. 执行 `npm test`。构建时会检查输入与图片哈希。向仓库贡献作品请提供可再分发的来源、署名和授权，勿直接使用参考站的示例图。

## 记录 Token 用量

使用 `codex exec --json` 时，从本次生成的 `turn.completed` 事件读取 `usage`。先用输入文件的 SHA-256 核对作品。将下列字段放入 `metadata.json` 的 `usage` 对象。没有可靠记录时省略该对象，界面显示「未记录」。

| 字段 | 含义 |
| --- | --- |
| `inputTokens` | `input_tokens`，包含已缓存的输入 |
| `cachedInputTokens` | `cached_input_tokens`，未返回时可省略 |
| `outputTokens` | `output_tokens`，其中的推理用量不重复相加 |
| `batchSize` | 同一轮生成的作品数，单件填 1。多件共用一组统计时，每件保留整批数值和实际件数 |

这些用量包含生成任务的上下文和工具交互。请勿用提示词长度估算，也不要将同一批的用量重复相加。只提交汇总数字，保留原始事件文件在本机。

## 游戏特效录制

三个原创特效各自通过 Codex 生成。静态图使用 1440×900，打开 ?preview=1 取帧。实录打开默认页面，Chrome 视口 800×500，等待 200ms 后点击，浏览器时钟每 40ms 前进一次，连续截取 100 帧。FFmpeg 以 25fps 编码为 640×400 的静音 H.264 MP4。将 clip.mp4 放入作品目录后重新运行 record.mjs 写入视频哈希。定步录制用于展示动画时间线，不代表设备实测帧率。

## 公开字段白名单

`metadata.json` 只允许 `model`、`effort`、`skills`、`size`、`output` 及可选的 `usage`。模型、档位与技能使用公开的简短标识，尺寸按 `1440 × 900` 填写，输出说明控制在 120 字符内。无法确认技能时写 null。用量对象仅允许上表四项。输入与媒体哈希由脚本生成，不能从制作目录传入。

记录和打包时都会拒绝额外字段，手工修改的 run.json 同样受检。白名单无法判断全部文本语义，提交前仍需人工检查公开文案、组织信息和图片内容。目录条目仅保留 id、title、category、tags、source、brief。
