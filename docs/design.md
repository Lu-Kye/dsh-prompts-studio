# 首版设计提案

## 调研依据

2026-12-14 按 [GitHub topic 与星标筛选](https://api.github.com/search/repositories?q=topic%3Adsh-plugin+stars%3A%3E%3D20000&sort=stars) 后检查仓库本身是否提供插件。星标为整个项目的查询快照，不能代表插件安装量。

| 项目 | 星标 | 对本项目有用的做法 |
| --- | ---: | --- |
| [dsh-our-free-model](https://github.com/Ebony-Vinyl/dsh-our-free-model/blob/HEAD/package.json) | 98,143 | 单独导出客户端、语言资源，验证分发包。首版无需引入其网关或账号功能。 |
| [花叔设计](https://github.com/alchaincyf/huashu-design/blob/HEAD/package.json) | 32,255 | 将技能、参考资料和样例随 DSH bundle 交付，用 files 控制分发范围。 |
| [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) | 294,743 | 官方宿主，接口依据。 |
| [awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin) | 26,645 | 插件索引，供发现项目和后续提交收录。 |

另参考 [DSH-better-sidebar](https://github.com/omdsh-dev/DSH-better-sidebar) 的多标签工作台。约 5.5k 星，低于筛选线。首版不依赖它。

## 面板

[官方侧栏](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-sidebar/README.zh.md) 保留工作区和会话导航。[布局服务](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-layout/README.zh.md) 支持右栏和全屏，右栏最窄 300px。建议在会话工具区设置入口，右栏打开作品库，具体挂载点需在目标版本验证。

- 列表顶部提供搜索和分类。宽度不足 420px 时用单列，其余用双列。缩略图下显示标题、两枚风格词和输出类型。详情返回时保留滚动位置与筛选。
- 详情按原比例展示作品，支持放大。生成记录紧邻作品，区分生成示例的模型和当前会话模型。点选风格词定位原文，只有明确标为变量的部分可以替换。
- 例子为「古代探宝三消」。把主题从古代遗迹换成海底遗迹，保留棋盘、目标与剩余步数。预览标注“原始示例”，底部提供复制及插入草稿。
- 随包提供静态预览，按需加载大图。浏览不读取聊天记录。首版不运行外部示例代码，也不在用户侧自动调用 Codex。

## 验收顺序

先选一张排版作品、一张游戏界面和一个动态效果，验证文字清晰度、构图与动效取帧。再扩展到约 20 条。每条预览须能追溯到实际运行。发布前核验 [官方插件指南](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/preset/agent-preset/skills/dsh-doc/references/plugin-development.md)、插件列表展示、干净 web profile 的安装与卸载、明暗主题、窄栏与草稿保护。
