# 主题素材来源

核对日期：2026-11-28（主题基础素材于 2026-10-27 核对，赛事标题像素字形子集于 2026-11-21 补充，吉祥物彩蛋与主题表情于 2026-11-25 增补，鲸鱼娘背景转码为 WebP 于 2026-11-28 完成）。本表记录随仓库提供的主题与赛事页面字体、图片和贴图；用户在浏览器中自行导入的素材不包含在仓库中。

| 素材 | 本地文件 | 来源与说明 |
| --- | --- | --- |
| 缝合像素字体 | [`public/fonts/fusion-pixel/`](../public/fonts/fusion-pixel/) | [TakWolf / Fusion Pixel Font](https://github.com/TakWolf/fusion-pixel-font)，SIL OFL 1.1；随字体保留[完整许可证](../public/fonts/fusion-pixel/LICENSE-OFL.txt) |
| 赛事标题像素字体 | [`cdu-event-pixels.woff2`](../public/fonts/fusion-pixel/cdu-event-pixels.woff2) | 从上方简体中文字体裁剪赛事双行标题所需字形（1.6 KiB），派生字体名为 CDU Event Pixels，沿用同一份 SIL OFL 1.1 许可证 |
| 方块像素贴图 | [`mc-grass.svg`](../public/images/mc-grass.svg)、[`mc-dirt.svg`](../public/images/mc-dirt.svg)、[`mc-dirt-deep.svg`](../public/images/mc-dirt-deep.svg) | 本 PR 提交的 SVG 像素贴图，沿用仓库 MIT 许可 |
| 鲸鱼娘 | [`whale-girl.webp`](../public/images/whale-girl.webp) | 来自 [fornarwhal / deepseek-whale-girl-icon](https://github.com/fornarwhal/deepseek-whale-girl-icon) 的 [`whale-girl-transparent.png`](https://github.com/fornarwhal/deepseek-whale-girl-icon/blob/main/whale-girl-transparent.png)，Git blob SHA `874139c1b15474f3188c4d4d565473683e8c17df`（上游原图）；本仓库文件为原图等比转码的 WebP（质量 88、保留透明通道、未裁剪未调色，816 KiB 降至 93 KiB），署名与许可不因转码改变；上游标注 CC BY-NC-SA 4.0，署名见下文 |
| 奶鲸 | [`milk-whale.jpg`](../public/images/milk-whale.jpg) | AI 创作图，维护者于 2026-10-27 确认其创作来源；作为本项目主题素材使用，复用请联系维护组 |
| 小计姬 | [`public/images/techne/`](../public/images/techne/) | 本 PR 提供的角色形象包，沿用现有角色插画的使用说明；复用请联系维护组。正文表情为同一批插画缩放出的 96 px WebP（[`inline/`](../public/images/techne/inline/)），不改变原图；其中 `question.webp` 是在 `bubble.webp` 的空白气泡内叠加矢量问号合成，未改动人物。这些表情**只在「小计姬」主题下显示**，其他主题自动隐藏，不会出现在别的配色里 |
| 成大吉祥物（彩蛋主题） | [`cdumascot.png`](../public/images/egg/cdumascot.png) | 成都大学官方吉祥物形象，由维护者于 2026-11-21 提供；**直接使用维护者提供的原图**，未做裁剪、抠图、透明化、扩图或调色，425×425 PNG（90 KiB） |

## 鲸鱼娘署名与使用说明

保留上游列出的署名：原创 OC「溟月」上善无形；DeepSeek 元素二创 ZipZipPipe；改进版修复 QYQCAMIAO。署名、素材来源、许可链接与 AI 创作说明统一记录在本仓库文档中，网页页脚不再展示这段素材说明。

素材按上游标注的 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) 使用，许可原文见[上游 LICENSE](https://github.com/fornarwhal/deepseek-whale-girl-icon/blob/main/LICENSE)。此图片不适用仓库代码的 MIT 许可。站点将其作为背景显示，并通过 CSS 裁切与叠加护读遮罩；保留上游修复说明。

上游 README 同时注明图片来自网络流传、具体作者未确认。本记录如实保留这一来源边界，不把上游的许可标注写成已经取得原作者的单独授权。
