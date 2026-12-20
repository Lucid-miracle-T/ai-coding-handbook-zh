# 测试驱动开发 / Test-Driven Development

分类：测试质量

别名：TDD

## 一句话

先写一个能发现问题的测试，再动手实现功能。

## 解释

先看到测试因为功能缺失而失败，再写刚够让它通过的代码。最后整理代码，确认结果仍然正确。

## 类比

无

## 使用场景

要让空搜索框显示全部词条，可以先写一个单元测试，要求输入空文字时返回完整列表。看到它失败后，再补上处理逻辑。

## 常见误区

测试一开始就通过了，可能是功能已经存在，也可能是测试没有检查到关键结果。先查原因。

## 示例提示词（仅供参考）

请用“空搜索框显示全部词条”演示先写测试、再实现、最后整理的过程。写出每步怎样判断对错。

## 相关术语

- [单元测试](unit-test.md)
- [回归测试](regression-test.md)
- [代码评审](code-review.md)

## 来源

- Martin Fowler · 测试驱动开发（已核对）：https://martinfowler.com/bliki/TestDrivenDevelopment.html

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
