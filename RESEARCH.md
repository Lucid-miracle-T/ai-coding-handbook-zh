# 调研与取舍
2026-12-18 查阅默认分支页面、GitHub API 仓库许可字段及根目录。

|项目|发现与边界|
|---|---|
|[dictionary-of-ai-coding](https://github.com/mattpocock/dictionary-of-ai-coding)|用日常问题引出术语。未见根许可，API 未识别。只借鉴从问题入手的思路。|
|[LLM-glossary](https://github.com/kingjly/LLM-glossary)|词条与任务模板分开放置。未见根许可，API 未识别。只借鉴给出可操作任务的思路。|
|[skills](https://github.com/mattpocock/skills/blob/main/LICENSE)|核读 MIT 正文，复用实质部分需保留 Matt Pocock 2026 版权和许可声明。参考技能按任务组织的方式。|

三者均未引入源文件、文本或译文。许可不明不视作获得授权。后续复用须复查具体版本、文件例外与通知要求。

[Astro](https://docs.astro.build/en/guides/deploy/github/) 有现成路由与构建能力，适合多种页面。首批仅目录和详情两种模板，采用 Node 内置文件 API 预生成 HTML，浏览器原生搜索，复用 Playwright 做浏览器测试。相对链接兼容项目子目录，无运行时依赖。若增加多种文档版式再评估迁移。

## v0.2.0（2026-12-20）

参照 [Agent Skills 规范](https://agentskills.io/specification)、[Codex Skills 文档](https://learn.chatgpt.com/docs/build-skills)、[Claude Code Skills 文档](https://code.claude.com/docs/en/skills)。采用带 name、description 的 SKILL.md 和按需阅读的 references 文件，不引入 MCP 服务、模型接口或额外部署依赖。网站与 Skill 使用同一个经过校验的内容源，避免两份内容逐渐不一致。

优先补充实际 AI 编程工作流中常遇到的八个概念，而非追求术语数量。二次扩展应依据真实使用者的问题和反馈，不默认新增分类或重构站点。
