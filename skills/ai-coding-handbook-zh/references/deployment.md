# 部署 / Deployment

分类：产品工程

别名：发布部署

## 一句话

把选好的软件版本放到目标位置，让它在那里运行。

## 解释

目标位置可以是只给团队试用的网站，也可以是所有访客都能打开的正式网站。

## 类比

无

## 使用场景

手册生成网页后，先放到试用网站，做一次冒烟测试。确定首页和搜索可用后，再更新公开网站。

## 常见误区

在自己电脑上看到新页面，不代表别人也能看到。要打开目标网址确认，出错时准备好恢复旧版。

## 示例提示词（仅供参考）

请给这次网站更新列一份检查表，写清怎样认出新版、怎样验证搜索、失败后怎样恢复旧版。不要执行发布。

## 相关术语

- [持续集成与持续交付](ci-cd.md)
- [环境变量](environment-variable.md)
- [冒烟测试](smoke-test.md)

## 来源

- AWS · CodeDeploy 部署实例（已核对）：https://docs.aws.amazon.com/codedeploy/latest/userguide/welcome.html

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
