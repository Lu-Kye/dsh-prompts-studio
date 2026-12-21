# DSH Prompts Studio

在 DeepSeek Harness 官方 Web UI 的右侧栏浏览提示词、查看生成结果，调整风格或主题后插入当前草稿。社区开源插件，中文界面。

![官方 DSH 右侧栏中的作品预览、模型、Skills 和 Token 用量](docs/sidebar-usage.jpg)

内置 24 条提示词，包含 14 条归藏原文、9 条项目原创和 1 条参考截图独立改写的提示词。19 个网页作品在 Chrome 中运行截图，4 个生图作品使用实际生成结果，1 个三维场景使用团结编辑器实拍。搜索覆盖标题、风格词、正文、执行补充和模型。收藏保存在当前浏览器，文本修改仅在当前面板内保留。

网格和列表都会显示生成示例时的语言模型、Skills 和 Token 用量。点开作品可查看输入、缓存命中和输出。总量按输入加输出计算，缓存命中已包含在输入中。13 件作品按单件记录，另 11 件沿用 5 个原始批次的实测总量。批次中部分作品已更新，其余作品仍保留当时的批次大小。标有「3 件合计」或「4 件合计」的卡片共用整批用量，无法拆分到单件。生图卡片展示调用工具的语言模型，图像工具没有返回底层模型名称。标注“本次改版”的三件作品只统计本次更新的模型用量。

## 雨夜便利店 · 宵灯街角

![雨夜便利店全景，团结编辑器 Play Mode 下的 Game View](builtin/raincorner/preview.webp)

打开「游戏」分类里的第一张卡片，点缩略图切换视角，放大后也可以用方向键左右浏览。[公开提示词](builtin/raincorner/prompt.md)由本项目独立改写，灵感来自用户提供的截图。实拍场景使用截图中的提示词和团结编辑器执行补充制作。店铺脚本由 tcc-cli 调用 codely-core 生成，街道、雨景、倒影和取景另行制作。此例的 Token 数仅包括店铺脚本生成过程中 codely-core 的 40 次已记录响应，包含上下文及缓存命中。

## 游戏特效

| 作品 | 效果 | 预览 |
| --- | --- | --- |
| [星穹白鹿](builtin/summon/index.html) | SSR 抽卡、烫金卡背、星轨与逐星点亮 | [播放](builtin/summon/clip.mp4) |
| [潮汐星阵](builtin/nova/index.html) | 法阵、晶体、能量光柱和冲击波 | [播放](builtin/nova/clip.mp4) |
| [熔金工坊](builtin/forge/index.html) | 赤曜护符强化、金属扫光和数值跳动 | [播放](builtin/forge/clip.mp4) |

下载仓库后可在浏览器中直接打开网页作品的 index.html 进行交互。插件在详情页播放本地静音录像，不运行作品代码。

## 安装

已在官方 `@deepseek-ai/dsh@0.3.0-rc.2` 的隔离 web profile 验证。需提供 `sidebarRightTabs` 的版本。请确认 `dsh --version` 对应官方 CLI。

在本仓库根目录执行以下命令。仓库包含预构建的 client.js，直接安装无需构建。

```sh
dsh plugin --profile web add "$PWD"
dsh web
```

打开会话右上角的右侧边栏，在「开始」页选择 **Prompts Studio**。已有标签页时可通过加号进入。若已开着 DSH，安装后重启并刷新网页。卸载使用 `dsh plugin --profile web remove dsh-prompts-studio`。

## 使用

1. 搜索「Octane Render」或「磨砂玻璃」，点作品看原比例大图、生成模型、推理档位和实际 Skills。点图片可放大。
2. 点风格词选中正文片段，或填写方括号参数。需要参考图或数据的模板请使用有权使用的素材，上传前遮挡账号、健康信息及工作资料。可切换「仅用原文」或「仅用正文」，移除项目附加指令。
3. 复制或插入草稿。插件不会自动发送或切换模型。编辑后仍显示初始示例。浏览无须 API Key，实际执行取决于当前 Agent 的能力。

## 开发

使用 Node.js 22+ 与 npm。运行 `npm ci` 和 `npm test` 重新生成客户端并校验目录和注册逻辑。修改后请连同 client.js 一起提交。运行 `npm pack --dry-run` 检查安装包。

- [客户端](src/client/index.jsx) 通过官方右栏注册表和会话输入接口接入。React 由 DSH 提供。
- [内置目录](builtin/catalog.json) 维护分类、原文出处、风格词和执行补充。
- [制作预览](scripts/README.md) 说明元数据、哈希和截图流程。插件只加载静态图片和预录视频，不执行示例 HTML。
- [早期调研](docs/design.md) 与 [选题草案](docs/prompt-research.md) 保留设计过程。实际入选以目录为准。

## 授权

项目采用 [MIT](LICENSE)。14 条提示词来自 [归藏](https://op7418.github.io/guizang-s-prompt/)，保留 [原始许可](builtin/LICENSE) 和 [署名](NOTICE.md)。本项目与 DeepSeek 无官方隶属关系。
