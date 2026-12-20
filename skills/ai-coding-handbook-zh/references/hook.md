# 钩子 / Hook

分类：AI 工具

别名：Hooks、事件钩子

## 一句话

在工具的特定事件发生时自动触发配置好的动作。

## 解释

在 Agent 工作流中，钩子可以在工具调用前后或其他生命周期事件运行命令或检查。具体事件、权限和执行机制由宿主工具决定。

## 类比

像门铃响起后自动亮灯。

## 使用场景

Agent 修改代码后自动运行格式检查，或在危险命令运行前检查参数。

## 常见误区

钩子不是提示词；如果配置了命令，它可能真的执行。不要给未经审核的脚本敏感权限。

## 示例提示词（仅供参考）

请先检查当前工具支持哪些钩子事件，给出最小的代码检查钩子及测试和撤销方式，不要直接修改全局配置。

## 相关术语

- [智能体](agent.md)
- [技能](skill.md)
- [沙箱](sandbox.md)
- [静态规则检查](lint.md)

## 来源

- Claude Code Hooks 指南（已核对）：https://code.claude.com/docs/en/hooks-guide?amp=

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
