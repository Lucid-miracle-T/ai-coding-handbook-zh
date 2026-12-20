# 回归测试 / Regression Test

分类：测试质量

别名：回归、回归验证

## 一句话

改完一处，再看看原来能用的功能有没有被改坏。

## 解释

把以前通过的检查保留下来，改动后再跑一遍。修过的错误也可以做成固定检查，防止旧问题回来。

## 类比

像修好窗锁后，再试试窗户能不能顺畅开合。

## 使用场景

给搜索加了英文缩写支持后，再搜一次原本能搜到的中文名，并试试清空搜索框。

## 常见误区

只检查新功能可能漏掉旧问题。冒烟测试先看关键功能能否使用，回归测试还要考虑哪些旧行为受到了影响。

## 示例提示词（仅供参考）

搜索刚支持英文缩写。请列出三个可能受影响的旧功能，每个给一个输入和预期画面。

## 相关术语

- [冒烟测试](smoke-test.md)
- [单元测试](unit-test.md)
- [持续集成与持续交付](ci-cd.md)
- [模型评估](eval.md)

## 来源

- IBM · 回归测试（已核对）：https://www.ibm.com/think/topics/regression-testing

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
