# 上下文压缩 / Context Compaction

分类：AI 基础

别名：上下文精简、Compaction

## 一句话

把较长的对话和工作记录整理成较短的上下文，以便继续处理任务。

## 解释

压缩可能保留目标、决策和当前进度，却丢失细节。它不是扩大上下文窗口，也不能替代仓库中的持久记录。不同工具的策略可能不同。

## 类比

像把厚厚的会议记录整理为交接笔记。

## 使用场景

长期编程对话接近上下文上限时，让 Agent 保留任务约束、文件路径、已验证结果及下一步。

## 常见误区

压缩后并不保证记得所有旧信息；关键事实应以实际文件和测试结果为准。

## 示例提示词（仅供参考）

请先整理当前任务的目标、已验证事实、未解决问题和关键文件路径，再压缩上下文；继续前重新核对关键事实。

## 相关术语

- [上下文窗口](context-window.md)
- [词元](token.md)
- [智能体](agent.md)

## 来源

- OpenAI Codex 最佳实践（已核对）：https://learn.chatgpt.com/guides/best-practices?translationFallback=es-419

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
