# 环境变量 / Environment Variable

分类：产品工程

别名：Env Var

## 一句话

程序运行时能按名字读取的外部设置。

## 解释

同一份代码放到不同地方，可以读取不同的值。这样换设置时，不必把代码里的内容改来改去。

## 类比

无

## 使用场景

试用网站读取名为 APP_ENV 的设置，值是 test 时就显示“测试版”。正式网站可以给同名设置另一个值。

## 常见误区

放在环境变量里的密码仍可能被打印出来。让助手排查时，只给变量名和虚构的例子。

## 示例提示词（仅供参考）

请用 APP_ENV=test 演示怎样决定是否显示“测试版”。只用这个例子，不要读取我的实际设置。

## 相关术语

- [部署](deployment.md)
- [持续集成与持续交付](ci-cd.md)
- [后端](backend.md)

## 来源

- Node.js · 环境变量（已核对）：https://nodejs.org/api/environment_variables.html

内容来自 [AI 编程手册贡献者](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh)，采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，此文件由原始词条自动生成。
