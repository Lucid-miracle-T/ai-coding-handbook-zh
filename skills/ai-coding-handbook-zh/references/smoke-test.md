# 冒烟测试 / Smoke Test

分类：测试质量

别名：冒烟检查、构建验证测试

## 一句话

新版本先快速试一下关键功能，看值不值得继续细测。

## 解释

每次部署后，可以先挑几项一旦失败就没法正常使用的操作，尽快发现大问题。

## 类比

像新电器第一次通电，先看能不能启动、有没有冒烟，再试每个按键。

## 使用场景

打开这个手册，搜索“拉取请求”，再点进详情。如果首页都打不开，就先解决首页问题。

## 常见误区

首页能打开，不代表每个链接都正确。还需要按改动范围做回归测试。

## 示例提示词（仅供参考）

请为这个手册写三项快速检查，覆盖打开首页、搜索“拉取请求”和进入详情。每项写明正常时应该看到什么。

## 相关术语

- [回归测试](regression-test.md)
- [端到端测试](e2e-test.md)
- [持续集成与持续交付](ci-cd.md)

## 来源

- Atlassian · 软件测试类型（已核对）：https://www.atlassian.com/continuous-delivery/software-testing/types-of-software-testing

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
