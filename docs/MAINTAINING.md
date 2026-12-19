# 维护者操作说明

本文负责本地排障、文档检查与仓库管理。贡献入口和合并流程见 [贡献指南](../CONTRIBUTING.md)，内容事实与审核见 [审校规范](CONTENT-REVIEW.md)。

## 验证入口

在仓库根目录安装依赖后运行：

```bash
npm ci
npm run verify
```

`verify` 依次执行类型检查、内容校验、文档校验、生产构建、测试与站内链接检查。单独执行 `npm test` 或 `npm run check:links` 前，先运行 `npm run build`，避免拿旧产物判断当前修改。

修改检查规则时，在 `tests/fixtures/content/` 或检查器测试中补充能暴露该问题的合法 / 错误样例。正式内容不能充当错误样例。

| 修改范围 | 本地验证 |
| --- | --- |
| 仅维护说明或普通 Markdown 文案 | `npm run check:docs`、`git diff --check`；任务另有完整验证要求时按要求执行 |
| 工具数据、内容、schema、页面、脚本或样式 | `npm run verify`；交互变更补充相关浏览器检查 |
| 主题交互、持久化，或搜索/筛选与主题兼容 | 先 `npm run verify`，再 `npm run test:browser` |

`verify` 不包含浏览器回归，也不访问外部链接。记录结果时写清实际执行的命令、版本与范围，不把类型、链接或 CI 通过当作文档语义一致、真实设备体验或内容事实审核的证明。

### 浏览器回归

主题、搜索、首页交互、术语表、工具目录、正文阅读、图片灯箱、手机端导航/抽屉、可选光效开关与赛事弹窗/抽屉共用 `tests/theme.browser.test.mjs`。需要运行浏览器回归时，先完成当前源码的 `npm run verify`，再运行：

```bash
npx playwright install chromium
npm run test:browser
```

浏览器测试使用刚构建的 `dist/`，在本机回环地址临时提供页面，完成后关闭服务与浏览器。CI 在常规验证后执行相同回归；Linux 安装浏览器依赖使用 `npx playwright install --with-deps chromium`。检查入口与关键行为分别见[主题模块](modules/theme.md#验证与排障)、[工具目录模块](modules/tool-catalog.md#验证与排障)、[搜索模块](modules/search.md#验证与排障)，共享测试文件还包含首页和指南等回归。

仅验证「本页目录」时，可在构建后运行 `node --test --test-name-pattern='桌面正文目录|正文目录只在' tests/theme.browser.test.mjs`。该检查覆盖指南和术语的标题顺序、键盘跳转、无 JavaScript、滚动定位与桌面显示条件。作品集合为空时，可在隔离副本中用 [`01-sample-work.md`](../tests/fixtures/content/valid/works/01-sample-work.md) 构建作品详情，核对目录是否在「作品档案」上方。

已有 Chrome 或 Edge 时，Windows PowerShell 也可通过 `$env:PLAYWRIGHT_CHANNEL = 'chrome'` 或 `$env:PLAYWRIGHT_CHANNEL = 'msedge'` 使用系统浏览器；自动查找不到时，用 `$env:PLAYWRIGHT_EXECUTABLE_PATH = 'C:\Program Files\Google\Chrome\Application\chrome.exe'` 指定实际安装路径。测试后移除本次设置的环境变量以恢复默认。手机视口模拟不等同于真实设备验收。

### 文档检查范围

`npm run check:docs` 检查根目录、`docs/`、`.github/` 的 Markdown，以及 `src/content/` 下以 `_` 开头的模板：

- 本地文件、目录、图片和 Markdown 标题锚点；引用式链接与 HTML 的 `href` / `src` 也检查。
- YAML 代码块的语法；代码围栏中标为 `yaml review-fields` 的示例，额外复用内容检查器的审校字段规则。
- 普通行内代码与代码块中的链接示例不当作真实引用。

外部链接不发网络请求；可达性、事实是否得到来源支持仍由维护者核对。文档检查也不能替代页面视觉、可访问性或内容审核与负责人确认。

## 内容缓存排查

删改 Markdown 后，如果本地验证仍提到已经删除的内容、旧搜索记录或旧审校状态，可能是内容缓存尚未刷新。先停止本地开发服务，在仓库根目录清理内容缓存与构建产物后重试：

```powershell
# Windows PowerShell
Remove-Item -LiteralPath 'node_modules/.astro', '.astro', 'dist' -Recurse -Force
npm run verify
```

```bash
# macOS / Linux
rm -rf node_modules/.astro .astro dist
npm run verify
```

Astro 5 的内容层缓存位于 `node_modules/.astro`，根目录 `.astro/` 也包含生成信息。CI 每次 `npm ci` 会重建依赖目录；CI 通过与本地清缓存后的验证结果分别记录。

新增或重命名内容文件后，如果 `astro check` 提示 `Duplicate id ...`，通常是旧缓存里还留着同 id 的条目；清理 `.astro` 后重跑即可。

在 Windows 上修改样式文件时，`npm run dev` 偶尔报 `EBUSY: resource busy or locked ... tmpdir`，是文件监听遇到编辑器的临时写入目录；开发服务一般仍在运行，重启即可恢复，不影响构建与验证结果。

内容检查器会显式拒绝 schema 之外的未知字段（例如已废弃的 `duration`），避免它们被 Zod 静默丢弃。

## 仓库管理设置

以下建议适用于管理员维护阶段；变更前请先用只读命令核实当前远端设置，不在本文重复堆积历史快照：

```bash
gh api repos/A7m0spHere/CDU-AI/branches/main/protection
gh api repos/A7m0spHere/CDU-AI/rulesets
```

- **当前基线（2026-12-06 核对）**：`main` 已开启分支保护，启用 PR 要求并禁止强制推送与删除；`verify` 必需状态检查、必需对话解决与 [`.github/CODEOWNERS`](../.github/CODEOWNERS) 强制审阅尚未开启。
- **推荐演进**：
  1. 在 `main` 分支保护上将 `verify` 设为必需状态检查，并开启必需对话解决；单人维护阶段可暂不要求 approval。
  2. 有第二位维护者后再开启 Code Owner 强制审阅，避免单人维护时无法处理自己的 PR。
  3. GitHub Actions 的 Workflow permissions 保持 **Read repository contents only**；CI 定义见 [ci.yml](../.github/workflows/ci.yml)，不读取外部 fork PR 的 secrets。
  4. 合并方式建议按维护组习惯保持一致（如 Squash 或 Merge）。

<details>
<summary>历史核对快照（2026-10-20 / 2026-12-06，仅供参考）</summary>

- `2026-10-20`：`main` 未开启分支保护（接口返回 404），无 Rulesets，已添加 `CODEOWNERS`。
- `2026-12-06`：`main` 已开启分支保护（`dismiss_stale_reviews: true`、`required_approving_review_count: 0`、`allow_force_pushes: false`、`allow_deletions: false`、`enforce_admins: false`）；必需状态检查、对话解决、签名与 Rulesets 未开启。

</details>
