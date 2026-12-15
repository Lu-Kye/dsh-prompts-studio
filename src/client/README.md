# 客户端接入

[右栏 API](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-sidebar-right/README.zh.md) 提供页面类型、引导入口和会话绑定。插件用 sidebarRightTabs.register 注册类型，随后在 sidebar.right.pane.tab 注册同一 key 的正文。ctx.effect 负责清理两处注册。

[草稿接口](https://github.com/deepseek-ai/deepseek-harness/blob/master/packages/client/ui-conversation/README.zh.md) 提供 inputActions。点击插入时捕获选区与版本，将插入点折叠到选区末尾。若宿主拒绝插入则保留编辑结果，用户可手动复制。插件不提交消息。
