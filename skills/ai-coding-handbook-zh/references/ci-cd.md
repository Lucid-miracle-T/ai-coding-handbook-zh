# 持续集成与持续交付 / Continuous Integration and Continuous Delivery

分类：产品工程

别名：CI/CD、持续集成、持续交付、持续部署

## 一句话

经常把代码合到一起，自动检查，再准备好可发布的版本。

## 解释

CI 指频繁合入改动并自动检查。CD 可以指持续交付，随时可以发布，也可以指持续部署，检查通过就自动上线。

## 类比

像面包店的生产线。面包烤好、检查完、装好袋后，可以等店员上架，也可以自动送上货架。

## 使用场景

手册新增词条后，系统自动检查链接并生成网页。团队可以先看预览，再决定是否部署到公开网站。

## 常见误区

看见检查通过，不代表访客已经能看到新版。还要确认是否完成了发布步骤。

## 示例提示词（仅供参考）

请为词典设计一套更新流程，标出自动检查、生成网页和人工确认发布的顺序。链接失效时应停在哪一步？

## 相关术语

- [部署](deployment.md)
- [冒烟测试](smoke-test.md)
- [环境变量](environment-variable.md)

## 来源

- Red Hat · CI/CD（已核对）：https://www.redhat.com/en/topics/devops/what-is-ci-cd

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
