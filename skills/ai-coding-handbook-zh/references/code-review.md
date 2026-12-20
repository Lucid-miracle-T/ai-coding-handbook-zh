# 代码评审 / Code Review

分类：测试质量

别名：代码审查、CR

## 一句话

请别人看看改动，找出可能出错或难懂的地方。

## 解释

评审者会对照任务目标看修改前后的代码，指出哪种操作会出问题，并说明如何验证。

## 类比

无

## 使用场景

有人发来拉取请求，想让搜索忽略大小写。你检查了英文，还可以追问中文搜索有没有受影响。

## 常见误区

排版整齐也可能算错结果。优先指出会影响用户的问题，再提可选的写法建议。

## 示例提示词（仅供参考）

请检查这份代码改动，优先找会让搜索结果出错的问题。给出文件位置、触发输入和预期结果，证据不足就注明。

## 相关术语

- [拉取请求](pull-request.md)
- [提交](commit.md)
- [测试驱动开发](tdd.md)
- [差异比较](diff.md)
- [静态规则检查](lint.md)

## 来源

- Google · 代码评审指南（已核对）：https://google.github.io/eng-practices/review/reviewer/

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
