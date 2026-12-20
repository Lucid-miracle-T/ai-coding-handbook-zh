# 差异比较 / Diff

分类：开发基础

别名：Git Diff、代码差异

## 一句话

查看两个版本之间哪些内容增加、删除或发生变化。

## 解释

Git 可以比较工作目录、暂存区及提交之间的差异；比较对象不同，输出也可能不同。差异是审查变更的依据，而不是测试结果。

## 类比

像批改作文时标注改动之处。

## 使用场景

检查 Agent 是否只修改了预期文件，是否意外删除代码。

## 常见误区

没有看到差异不代表没有问题，也不代表所有改动都已暂存。

## 示例提示词（仅供参考）

请列出工作区和暂存区的 Git 差异，指出每处变更的目的与风险，不要提交或回滚。

## 相关术语

- [Git 版本控制](git.md)
- [提交](commit.md)
- [代码评审](code-review.md)

## 来源

- Git diff 官方文档（已核对）：https://git-scm.com/docs/git-diff

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
