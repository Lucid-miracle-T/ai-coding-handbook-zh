# 词元 / Token

分类：AI 基础

别名：词块

## 一句话

模型把文字拆开后，用来计数的小片段。

## 解释

一段文字会被拆成许多词元。一个字可能占几个词元，空格和标点也可能算在内。

## 类比

像把一句话剪成纸片。不同模型的剪法可能不同。

## 使用场景

助手读不完整份文档时，可以先看它占了多少词元，再和上下文窗口的容量比较。

## 常见误区

用字数只能粗估。这里的 Token 指文字片段，登录时用来证明身份的令牌也叫 token，含义不同。

## 示例提示词（仅供参考）

请用“今天下雨了”演示字数和词元数的区别。没有实际计数工具时，不要猜具体数字。

## 相关术语

- [大语言模型](llm.md)
- [上下文窗口](context-window.md)
- [上下文压缩](context-compaction.md)

## 来源

- OpenAI · 词元与计数（已核对）：https://help.openai.com/en/articles/4936856-what-are-tokens-and-how-to-count-them

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
