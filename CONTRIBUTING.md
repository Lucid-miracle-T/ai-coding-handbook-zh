# 贡献指南

无需写代码也可以参与。先搜索[已有问题](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh/issues)，没有重复记录时可[提交反馈](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh/issues/new)。请说明哪一句难懂、你怎样理解它，并附上可靠出处或改写建议。不要贴出真实密钥或私人信息。

## 修改和验证

1. 从 main 创建分支，尽量让一次改动只解决一个问题。
2. 词条使用原创中文。核对链接是否支持对应说法，禁止直接搬运或翻译未获授权的文字。
3. 用 Node.js 22 或更新版本按 README 安装依赖和 Chromium，运行 npm run typecheck、npm run build、npm test、npm run test:fixture。页面改动请附上手机和桌面截图。无法执行的检查请明确说明。
4. 发起拉取请求，说明理由、影响范围、验证结果和来源。提交前请确认你有权按本项目相应许可提供改动，代码适用 [MIT](LICENSE)，原创内容适用 [CC BY 4.0](LICENSE-CONTENT.md)。

## 词条格式

content/terms.json 是 UTF-8 JSON 对象数组。每项必填如下，内容为纯文本，禁止 HTML。

|字段|要求|
|---|---|
|slug / category|从 catalog.json 中按分类取稳定短名，唯一，不随标题改变|
|zh / en|中文名、完整英文名，字符串|
|aliases|字符串数组，包含缩写与常用别名|
|simple|一句话说明用途，用在卡片和详情开头|
|analogy|贴近生活的类比，不适合则为 null|
|explanation / scenario / misconception|分别用一句或两句解释含义、具体场景、错误理解与纠正|
|prompt|可直接交给助手的具体指令，写明检查目标和可验证输出，不适用时为 null|
|related|至少一个其他词条 slug，不重复|
|sources|至少一个对象，含 title、url（HTTPS）、status（verified 或 pending）。逐页核对支持的结论后才标 verified|

新增词条同步更新目录，来源核对方法写入 content/SOURCES.md。用原创例子，区分通用工程概念和厂商约定，避免绝对承诺。提交前复查变更范围、来源、授权和测试结果。通过独立分支提交，说明修改动机、验证方法与遗留疑点。

## 内容契约和自动验收

- 同一词条内部可以保留同义拼写，跨词条的中文名、英文名、别名与 slug 按搜索归一化后不得冲突，避免搜索和正文链接产生歧义。
- 每个词条的参考来源 URL 不得重复；不同词条可以引用同一可靠来源。未知字段应被拒绝，防止拼写错误被静默忽略。
- 数据结构新增字段时，同步维护 types/content.ts、运行时 validate.js、生成器和测试。来源状态必须真实，不把格式校验当作事实核查。
- CI 只验收，不自动发布。通过评审后由维护者另行确认发布。
