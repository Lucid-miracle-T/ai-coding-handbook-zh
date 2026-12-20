# 模型上下文协议 / Model Context Protocol

分类：AI 工具

别名：MCP

## 一句话

让不同的 AI 助手按同一套规则连接外部工具。

## 解释

有了这套约定，智能体可以询问工具能做什么、需要提供哪些信息，再按约定发出请求。

## 类比

像通用插座。插头的规格统一了，能不能用电还要看开关。

## 使用场景

你问“第 42 号问题修好了吗？”助手可以通过 MCP 向项目记录工具查询，再把最新状态告诉你。

## 常见误区

能查记录不代表能改记录。即使工具支持修改，也可以只给助手查看权限。

## 示例提示词（仅供参考）

请列出当前可用的 MCP 查询工具和各自需要的信息。不要调用工具，看不到清单就直说。

## 相关术语

- [智能体](agent.md)
- [应用程序编程接口](api.md)

## 来源

- MCP 官方介绍（已核对）：https://modelcontextprotocol.io/docs/getting-started/intro

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
