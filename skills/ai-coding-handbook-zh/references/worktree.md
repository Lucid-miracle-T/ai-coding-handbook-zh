# 工作树 / Git Worktree

分类：开发基础

别名：Worktree、Git 工作树

## 一句话

让同一个 Git 仓库拥有多个可以分别检出分支的工作目录。

## 解释

多个工作树共享仓库对象与部分 Git 元数据，但拥有各自的工作目录和索引。通常不能同时在多个工作树检出同一个分支。

## 类比

像同一份工程档案的多个独立工作台。

## 使用场景

在不打断主工作目录的情况下，让 Agent 在另一个分支修复 Bug。

## 常见误区

工作树不是独立备份，也不会自动合并修改。

## 示例提示词（仅供参考）

请先检查当前仓库和工作树状态，为本次修复使用独立分支与工作树；不修改原工作目录，也不自动合并。

## 相关术语

- [Git 版本控制](git.md)
- [分支](branch.md)
- [提交](commit.md)

## 来源

- Git worktree 官方文档（已核对）：https://git-scm.com/docs/git-worktree

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
