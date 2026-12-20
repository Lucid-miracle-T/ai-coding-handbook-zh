# 沙箱 / Sandbox

分类：AI 工具

别名：沙箱环境

## 一句话

限制程序可以访问的文件、网络或其他资源的执行环境。

## 解释

沙箱通过权限边界限制执行行为，授权范围由工具和部署环境决定。沙箱与用户审批是不同概念，不能假定有沙箱就绝对安全。

## 类比

像在划定范围的实验场地做实验。

## 使用场景

让编程 Agent 在指定工作区修改代码，而不是任意访问个人目录。

## 常见误区

沙箱不等于虚拟机，也不保证所有错误或泄露都能被阻止。

## 示例提示词（仅供参考）

请说明本次任务需要哪些文件和网络权限；优先在当前沙箱内完成，不扩大权限，并报告被阻止的操作。

## 相关术语

- [智能体](agent.md)
- [钩子](hook.md)
- [命令行界面](cli.md)

## 来源

- OpenAI Agent 审批与安全（已核对）：https://learn.chatgpt.com/docs/agent-approvals-security?surface=cli

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
