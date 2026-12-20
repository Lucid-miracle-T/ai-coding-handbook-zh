# 上下文窗口 / Context Window

分类：AI 基础

别名：上下文长度、上下文限额

## 一句话

模型一次能处理的输入和输出总量上限，通常用词元（Token）衡量。不同模型的上限可能不同。

## 解释

系统提示、这次发给模型的聊天记录和文件内容，以及模型生成的回答，通常都占用窗口。单次回答能写多长，还要看模型的输出上限。

## 类比

像一张书桌。书柜里还有很多资料，但桌上只能摊开一部分。

## 使用场景

对话很长时，助手可能看不到最初那句“只调整手机页面”。继续前，先把这条要求和当前问题放在一起。

## 常见误区

聊天记录还在屏幕上，不代表模型每次都能读到全部记录。

## 示例提示词（仅供参考）

请把当前任务压缩成三行，分别写目标、不能改的地方和下一步。缺失的要求写“待确认”。

## 相关术语

- [词元](token.md)
- [大语言模型](llm.md)
- [智能体](agent.md)
- [上下文压缩](context-compaction.md)

## 来源

- Claude · 上下文窗口（已核对）：https://platform.claude.com/docs/en/build-with-claude/context-windows

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
