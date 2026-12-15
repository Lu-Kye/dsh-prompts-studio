# 制作预览

1. 新建临时目录，在 input 文件写入 prompt.md 去除末尾空白后的正文。若有 brief，追加两个换行和 brief，文件末尾不额外换行。
2. 本批使用 Codex CLI 0.177.4，通过 `codex exec -m gpt-6.3-astra -c 'model_reasoning_effort="medium"'` 制作。首批三个代码作品共用一次会话，约定离线、自包含、原生 JS 可替代外部依赖，以效果预览为目标。四个生图示例分别调用内置 image_gen。记录实际技能，不将实现技术当作技能。
3. 对本地 HTML 使用 Chrome 截图，视口参见 run.json。宝箱可用 `?preview=1` 定位展示帧。生图作品保留原始输出作为 result.png，代码作品的截图也命名为 result.png。肉眼检查布局、素材和字体。
4. 在临时目录写 metadata.json，字段参见 run.json，去掉两个哈希。运行 `node scripts/record.mjs <id> <临时目录>`，需要安装 cwebp。该命令压缩 WebP 并生成记录。不要提交原始日志、凭据或个人路径。
5. 执行 `npm test`。构建时会检查输入与图片哈希。向仓库贡献作品请提供可再分发的来源、署名和授权，勿直接使用参考站的示例图。

## 游戏特效录制

三个原创特效各自通过 Codex 生成。静态图使用 1440×900，打开 ?preview=1 取帧。实录打开默认页面，Chrome 视口 800×500，等待 200ms 后点击，浏览器时钟每 40ms 前进一次，连续截取 100 帧。FFmpeg 以 25fps 编码为 640×400 的静音 H.264 MP4。将 clip.mp4 放入作品目录后重新运行 record.mjs 写入视频哈希。定步录制用于展示动画时间线，不代表设备实测帧率。
