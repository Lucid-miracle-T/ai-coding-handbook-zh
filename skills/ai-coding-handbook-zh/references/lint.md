# 静态规则检查 / Lint

分类：测试质量

别名：Linter、代码规范检查、Linting

## 一句话

按指定规则分析代码，发现可能的错误和不一致写法。

## 解释

Lint 工具通常分析源代码并报告违反规则的位置，部分规则可以自动修复。实际能力取决于语言、插件和规则配置。

## 类比

像编辑按一份规则表检查稿件。

## 使用场景

提交前利用 ESLint 检查 JavaScript 中未使用的变量或不符合规则的写法。

## 常见误区

Lint 不等于格式化，也不等于运行测试。自动修复可能改动文件，仍需审查。

## 示例提示词（仅供参考）

请运行项目现有 Lint 命令，区分错误与警告，只修复本次任务涉及的问题，展示修改后的差异。

## 相关术语

- [类型检查](type-check.md)
- [代码评审](code-review.md)
- [钩子](hook.md)

## 来源

- ESLint 官方入门指南（已核对）：https://eslint.org/docs/latest/use/getting-started

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
