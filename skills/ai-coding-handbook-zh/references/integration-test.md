# 集成测试 / Integration Test

分类：测试质量

别名：联调测试

## 一句话

把几个部分接起来，检查它们能不能配合。

## 解释

单元测试检查每个部分单独工作时的表现。把它们连起来，还得看一边发出的信息，另一边能否正确接收和使用。

## 类比

像试水管接头。两段管子各自完好，接起来才知道会不会漏水。

## 使用场景

在测试网站下单后，检查后端有没有把订单写进数据库，再读回来核对数量和金额。

## 常见误区

只看到“下单成功”还不够。如果要验证订单有没有存好，就得查实际保存的记录。

## 示例提示词（仅供参考）

请设计一个检查订单保存的例子。买 2 本每本 15 元的书，说明保存后要查哪条记录、核对哪些数字。

## 相关术语

- [单元测试](unit-test.md)
- [端到端测试](e2e-test.md)
- [后端](backend.md)

## 来源

- Martin Fowler · 集成测试（已核对）：https://martinfowler.com/bliki/IntegrationTest.html

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
