# 单元测试 / Unit Test

分类：测试质量

别名：单测

## 一句话

单独检查一小段代码，看它能不能算对或做对一件事。

## 解释

先给定输入，再写明应该得到什么结果。实际结果对不上，测试就会报错。

## 类比

像单独试一节电池有没有电，暂时不管整台收音机。

## 使用场景

单价 20 元，买 3 件应该是 60 元。只测试计算总价的代码，不用打开购物网站。

## 常见误区

总价算对了，订单仍可能保存失败。几个部分能否配合，要靠集成测试来检查。

## 示例提示词（仅供参考）

请给“总价等于单价乘数量”写两个测试例子，分别买 3 件和 0 件。单价 20 元，写出预期金额。

## 相关术语

- [集成测试](integration-test.md)
- [测试驱动开发](tdd.md)
- [回归测试](regression-test.md)
- [类型检查](type-check.md)

## 来源

- Martin Fowler · 单元测试（已核对）：https://martinfowler.com/bliki/UnitTest.html

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
