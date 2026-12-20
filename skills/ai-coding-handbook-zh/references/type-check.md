# 类型检查 / Type Checking

分类：测试质量

别名：Typecheck、Type Check

## 一句话

检查代码中的值和接口是否符合预先约定的类型。

## 解释

以 TypeScript 为例，类型检查可以在运行前发现一些类型不兼容的问题，也可以配置不生成输出文件。它不替代运行时检查或业务逻辑测试。

## 类比

像在接线前检查插头和接口是否匹配。

## 使用场景

修改函数参数或 API 返回类型后，检查调用方是否仍然兼容。

## 常见误区

类型检查通过不代表程序逻辑一定正确；也不要靠关闭检查来掩盖错误。

## 示例提示词（仅供参考）

请使用项目现有的类型检查命令，定位实际错误，优先修正类型定义或调用逻辑，不通过关闭检查来绕过问题。

## 相关术语

- [应用程序编程接口](api.md)
- [单元测试](unit-test.md)
- [静态规则检查](lint.md)

## 来源

- TypeScript noEmit 官方文档（已核对）：https://www.typescriptlang.org/tsconfig/noEmit.html

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
