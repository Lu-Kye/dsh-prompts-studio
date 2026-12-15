# 归藏提示词库调研

2026-12-14 核对了[在线画廊](https://op7418.github.io/guizang-s-prompt/)和[源仓库快照](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/README.md)。画廊内嵌索引共 131 条，包含图像 97 条、视频 32 条、文本 2 条。下列 20 项优先覆盖界面、场景、图标、排版与动效。每项的标题链接指向固定版本的仓库文件，原帖链接来自画廊的 source 字段，未逐条验证 X 的访问权限。

表中用途是本项目提出的试做方案，未复制提示词正文或示例素材。模型名称沿用画廊标注，未实测生成效果。游戏类多数只产出视觉稿，棋盘规则、任务逻辑与交互需要另行实现。

## 游戏美术与反馈

| 候选 | 画廊标注模型 | 试做方案与检查要点 | 来源 |
| --- | --- | --- | --- |
| [古代探宝三消界面](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/image/%E4%B8%AD%E5%9B%BD%E5%8F%A4%E4%BB%A3%E6%8E%A2%E5%AE%9D%E4%B8%89%E6%B6%88%E6%B8%B8%E6%88%8F%20UI.md) | Seedream 5.0 | 用原创玉石与陶器设计棋子，检查目标栏、剩余步数和棋盘在竖屏中能否同时看清。 | [原帖](https://x.com/op7418/status/2074862226905948549) |
| [古代城镇探索界面](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/image/%E9%87%91%E7%93%B6%E6%A2%85ARPG%E6%B8%B8%E6%88%8F%E6%88%AA%E5%9B%BE.md) | GPT-Image-2 | 给原创水乡设定一个寻人任务，检查任务提示和小地图是否遮挡可交互建筑。 | [原帖](https://x.com/op7418/status/2046520509651886451) |
| [进阶关卡地图](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/image/%E8%81%8C%E4%B8%9A%E7%88%B1%E5%A5%BD%E8%BF%9B%E9%98%B6%E4%B9%8B%E8%B7%AF%E5%85%B3%E5%8D%A1%E5%9C%B0%E5%9B%BE.md) | Nano Banana Pro | 把教程、分支挑战和终点连成路线，用轮廓区分已完成、可进入和未解锁节点。 | [原帖](https://x.com/op7418/status/1997722842042085409) |
| [场景宣传海报](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/image/%E5%BD%B1%E8%A7%86%E5%89%A7%E3%80%81%E5%B0%8F%E8%AF%B4%E3%80%81%E6%B8%B8%E6%88%8F%E5%9C%BA%E6%99%AF%E6%B5%B7%E6%8A%A5.md) | Seedream、Nano Banana Pro | 从原创关卡中选出地标，制作能辨认入口、路线与目的地的立体海报。 | [原帖](https://x.com/op7418/status/1998355915456790916) |
| [世界观长图](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/image/%E5%B0%8F%E8%AF%B4%E5%89%A7%E6%83%85%E4%B8%96%E7%95%8C%E8%A7%82%E4%BB%8B%E7%BB%8D%E9%95%BF%E5%9B%BE.md) | GPT-Image-2 | 用自有设定表梳理阵营和事件，逐项对照剧情时间线，避免提前透露结局。 | [原帖](https://x.com/op7418/status/2046578883475243176) |
| [等距建筑图标](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/image/%E5%BB%BA%E7%AD%91%E7%85%A7%E7%89%87%E8%BD%AC%E7%AD%89%E8%B7%9D%E5%9B%BE%E6%A0%87.md) | Nano Banana | 以自有建筑草图制作商店与旅店图块，在同一网格检查朝向和占地。 | [原帖](https://x.com/op7418/status/1961485790124359819) |
| [破框角色卡](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/image/%E8%A7%92%E8%89%B2%E7%A0%B4%E6%A1%86%E5%8D%A1%E7%89%87.md) | GPT-4o | 让原创信使的围巾越过卡框，保留卡名、费用和说明的安全区域。 | [原帖](https://x.com/op7418/status/1912782048160542886) |
| [连续故事分镜](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/image/%E5%8F%82%E8%80%83%E5%9B%BE%E7%94%9F%E6%88%90%E8%BF%9E%E7%BB%AD%E6%95%85%E4%BA%8B%E5%88%86%E9%95%9C.md) | Nano Banana | 从角色与场景参考图推演相遇、交谈和离开三个镜头，核对服装与运动方向。 | [原帖](https://x.com/op7418/status/1963163922342523023) |
| [角色杂志封面](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/image/%E6%B8%B8%E6%88%8F%E8%A7%92%E8%89%B2%E6%97%B6%E5%B0%9A%E6%9D%82%E5%BF%97%E5%B0%81%E9%9D%A2.md) | GPT-4o | 为原创角色设计虚构刊名和当期主题，缩小后核对角色剪影与刊名。 | [原帖](https://x.com/op7418/status/1906959653667582068) |
| [成就解锁动效](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/Text/%E6%89%8B%E6%B8%B8%E9%AB%98%E5%85%89%E6%97%B6%E5%88%BB%E5%8A%A8%E6%95%88.md) | Opus 5.5 | 用单页 HTML 验证触发、揭晓和回到操作界面的节奏，测试重复播放。 | [原帖](https://x.com/op7418/status/2104085484347818226) |

## 产品与视觉设计

| 候选 | 画廊标注模型 | 试做方案与检查要点 | 来源 |
| --- | --- | --- | --- |
| [网页换主题](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/image/%E7%BD%91%E9%A1%B5%E6%88%AA%E5%9B%BE%E6%8D%A2%E4%B8%BB%E9%A2%98.md) | Seedream 4.0 | 保留自有页面的网格与导航，置换新主题的图片和文案，对比换行与裁切。 | [原帖](https://x.com/op7418/status/1964614303442739450) |
| [界面展示图](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/image/%E5%BE%AE%E8%BD%AF%20Fluent%20%E9%A3%8E%20UI%20%E5%8C%85%E8%A3%85.md) | Nano Banana Pro、Seedream | 将产品截图拆成前后层，突出当前操作，检查主按钮和正文仍可辨认。 | [原帖](https://x.com/op7418/status/2022721414462374031) |
| [应用图标](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/image/%E5%8F%82%E8%80%83%E9%A3%8E%E6%A0%BC%E7%94%9F%E6%88%90%E5%BA%94%E7%94%A8%E5%9B%BE%E6%A0%87.md) | Seedream 4.0 | 依据自有图标规范扩展计时器图标，在小尺寸检查笔画与留白是否一致。 | [原帖](https://x.com/op7418/status/1965407894335373407) |
| [果冻材质图标](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/image/3D%E6%9E%9C%E5%86%BB%E5%9B%BE%E6%A0%87.md) | GPT-4o | 对同一图形比较两种透明度，检查高光是否淹没中心符号。 | [原帖](https://x.com/op7418/status/1951230699283141075) |
| [渐变色板](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/image/%E7%85%A7%E7%89%87%E6%B8%90%E5%8F%98%E8%89%B2%E6%9D%BF.md) | GPT-4o | 从场景参考图提炼五组渐变，用取色工具复核色值后再写入设计规范。 | [原帖](https://x.com/op7418/status/1905888224129737147) |
| [可编辑](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/Text/%E4%BF%A1%E6%81%AF%E5%9B%BE%E8%BD%AC%E5%8F%AF%E7%BC%96%E8%BE%91SVG.md) | GPT（ChatGPT） | SVG 从自有流程图拆出文字和路径，用矢量编辑器验证节点可独立移动、文字可编辑。 | [原帖](https://x.com/op7418/status/1983170448272900480) |
| [票据式封面](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/image/%E7%A5%A8%E6%8D%AE%E9%A3%8E%E5%B0%81%E9%9D%A2%E6%B5%B7%E6%8A%A5.md) | Nano Banana Pro | 用活动名称、日期和场地排成入场券，缩略图优先读出活动名称。 | [原帖](https://x.com/op7418/status/2013920609038893233) |
| [社论信息图](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/image/%E6%89%81%E5%B9%B3%E6%8F%92%E7%94%BB%E7%A4%BE%E8%AE%BA%E9%A3%8E%E4%BF%A1%E6%81%AF%E5%9B%BE.md) | Nano Banana Pro | 将一组带来源的数据转为插画和对比图，复核单位、比例与图例。 | [原帖](https://x.com/op7418/status/1998003256975618372) |
| [杂志内页](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/image/%E6%95%B4%E7%AF%87%E6%96%87%E7%AB%A0%E6%8E%92%E7%89%88%E6%88%90%E6%9D%82%E5%BF%97%E9%A1%B5.md) | Nano Banana Pro | 将授权短文排成图文跨页，校对正文、引语和跨栏阅读顺序。 | [原帖](https://x.com/op7418/status/1991702565579563166) |
| [手绘标题动画](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/Video/%E6%96%87%E5%AD%97%E6%A0%87%E9%A2%98%E5%8A%A8%E7%94%BB.md) | Veo 3 | 以原创栏目名和副标题制作片头，在末帧检查字形完整性与可读时长。 | [原帖](https://x.com/op7418/status/1925453298506809744) |

## 授权与使用边界

[仓库 LICENSE](https://github.com/op7418/guizang-s-prompt/blob/f6ced226627e7175120f19f6e278b592209ab72f/LICENSE) 标明 MIT，版权署名为 Copyright (c) 2025 op7418。若分发仓库内容的副本或实质性部分，应附原版权及许可声明，建议随包保留完整 LICENSE。仓库许可本身不能证明第三方角色、商标、照片和外链素材均已获授权。试做时使用原创或已获授权的素材，并单独核对所选模型的使用条款。
