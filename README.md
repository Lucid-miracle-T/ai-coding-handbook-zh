# AI Coding Handbook 中文手册

**v0.2.0 · 公开测试版**　[在线阅读](https://lucid-miracle-t.github.io/ai-coding-handbook-zh/) · [反馈问题](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh/issues/new) · [参与贡献](CONTRIBUTING.md)

第一次让 AI 改代码，助手说“已提交，冒烟测试通过”，你该检查什么？先查[提交](https://lucid-miracle-t.github.io/ai-coding-handbook-zh/terms/commit/)和[冒烟测试](https://lucid-miracle-t.github.io/ai-coding-handbook-zh/terms/smoke-test/)，再用词条里的提示词追问具体操作和结果。

手册收录 38 个词条，分为 AI 基础、AI 工具、开发基础、测试质量和产品工程。输入中文、英文或缩写即可搜索。点击正文中带下划线的术语，可以继续查阅。阅读无需账号、数据库或 AI API。

![旧版中文手册首页，展示搜索框、分类和术语卡片](screenshots/home.png)

[查看手机上的集成测试词条截图](screenshots/mobile.png)

## 使用与反馈

内容经 AI 辅助起草和编辑，尚未经过系统的真人新手可用性测试。例子用于说明概念，复制提示词前请检查任务范围和权限，移除真实凭据与个人信息。查阅[来源说明](content/SOURCES.md)和[选型记录](RESEARCH.md)。

发现解释难懂、链接失效或页面异常时，请在 [Issues](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh/issues) 附上词条链接、遇到的问题和预期结果。报告页面问题时请补充浏览器、屏幕宽度和复现步骤。请勿公开敏感日志或未脱敏截图。

## 本地使用
需要 Node.js 22 或更新版本。仅构建和预览不需要安装第三方包。

```sh
npm run build
npm run preview
```

打开 [本地目录](http://127.0.0.1:4173/ai-coding-handbook-zh/)，用 Ctrl+C 结束服务。构建会重建 dist，勿在该目录保存手工修改。目录页按 / 聚焦搜索框。复制需要安全上下文（HTTPS 或本机回环地址），被拒绝时可手动复制选中的文本。

## Agent Skill

可以将手册作为 Codex 或 Claude Code 的教学参考 Skill 使用。先运行 `npm run build`，然后复制整个 `dist/skills/ai-coding-handbook-zh/` 目录（包括 `SKILL.md`、`references/` 和许可文件）到所需位置，保留目录名。不要只复制模板。

|工具|项目级安装目录|用户级安装目录|
|---|---|---|
|[Codex](https://learn.chatgpt.com/docs/build-skills)|`.agents/skills/`|`~/.agents/skills/`|
|[Claude Code](https://code.claude.com/docs/en/skills)|`.claude/skills/`|`~/.claude/skills/`|

`~` 表示用户主目录。按需安装一个或两个工具，重新打开会话并确认工具识别了该 Skill。示例：`使用 ai-coding-handbook-zh，解释 worktree 和 branch 的区别，并结合当前仓库举例。` Claude Code 也可尝试 `/ai-coding-handbook-zh`。不需要额外的服务器、API Key 或 MCP；使用宿主工具自身的模型。

构建时会从 `content/terms.json` 和 `catalog.json` 生成索引与参考文件，与网站共享内容；更改词条后重新构建、更新整个 Skill 目录即可。不要编辑生成文件。本版本已设计文件一致性测试，实际工具模型调用仍需安装后验证。

## 验证
开发检查使用 Node.js 22 或更新版本（TypeScript 只用于检查现有数据校验器、静态生成器及类型夹具，不生成代码），不会增加站点运行依赖。

```sh
npm ci
npm run typecheck
npm run build
npx --no-install playwright-core install chromium
npm test
npm run test:fixture
```

Linux 如缺系统依赖，可使用 `npx --no-install playwright-core install --with-deps chromium`。无头回归默认使用 Playwright 管理的 Chromium，也可通过 BROWSER_CHANNEL 选用已安装的 chrome/msedge，或通过 BROWSER_EXECUTABLE 指定兼容 Chromium 的可执行文件路径（二者不可同时使用）。测试在隔离浏览器中检查剪贴板，使用系统浏览器前仍建议保存重要剪贴板内容。夹具测试使用两条独立样本并清理临时目录；测试不访问外部参考站点。

GitHub Actions 在 push 和 PR 上进行类型检查、构建和两套回归，不自动部署。

## 发布方式

从要发布的提交执行构建与测试。仅将 dist 中的静态文件（含 .nojekyll 与 LICENSE.txt）发布到 gh-pages 分支根目录。GitHub Pages 设置为从该分支的根目录部署。上线后复查首页、深链接、搜索、复制和窄屏布局。

## 许可范围

| 材料 | 许可 |
| --- | --- |
| 自有 JavaScript、模板、样式、构建与预览脚本、自动化测试 | [MIT](LICENSE)，复制或分发代码时保留版权与许可声明 |
| 有权授权的原创词条、示例提示词、文档正文和截图中的原创内容 | [CC BY 4.0](LICENSE-CONTENT.md)，复用时署名、链接来源和许可，并标注改动 |

生成的网页同时包含代码和内容，各部分分别适用上述许可。第三方依赖及外部参考资料遵循各自的许可。引用链接不代表获得转载权。
