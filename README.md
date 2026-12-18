# AI Coding Handbook 中文手册

**v0.1.2 · 早期公开测试版**　[在线阅读](https://lucid-miracle-t.github.io/ai-coding-handbook-zh/) · [反馈问题](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh/issues/new) · [参与贡献](CONTRIBUTING.md)

第一次让 AI 改代码，助手说“已提交，冒烟测试通过”，你该检查什么？先查[提交](https://lucid-miracle-t.github.io/ai-coding-handbook-zh/terms/commit/)和[冒烟测试](https://lucid-miracle-t.github.io/ai-coding-handbook-zh/terms/smoke-test/)，再用词条里的提示词追问具体操作和结果。

手册收录 30 个词条，分为 AI 基础、AI 工具、开发基础、测试质量和产品工程。输入中文、英文或缩写即可搜索。点击正文中带下划线的术语，可以继续查阅。阅读无需账号、数据库或 AI API。

![中文手册首页，展示搜索框、分类和术语卡片](screenshots/home.png)

[查看手机上的集成测试词条截图](screenshots/mobile.png)

## 使用与反馈

内容经 AI 辅助起草和编辑，尚未经过系统的真人新手可用性测试。例子用于说明概念，复制提示词前请检查任务范围和权限，移除真实凭据与个人信息。查阅[来源说明](content/SOURCES.md)和[选型记录](RESEARCH.md)。

发现解释难懂、链接失效或页面异常时，请在 [Issues](https://github.com/Lucid-miracle-T/ai-coding-handbook-zh/issues) 附上词条链接、遇到的问题和预期结果。报告页面问题时请补充浏览器、屏幕宽度和复现步骤。请勿公开敏感日志或未脱敏截图。

## 本地使用
需要 Node.js 22 或更新版本。仅构建和预览不需要安装第三方包。

```sh
npm run build
npm run preview
```

打开 [本地目录](http://127.0.0.1:4173/ai-coding-handbook-zh/)，用 Ctrl+C 结束服务。构建会重建 dist，勿在该目录保存手工修改。目录页按 / 聚焦搜索框。复制需要安全上下文（HTTPS 或本机回环地址），被拒绝时可手动复制选中的文本。

## 验证
在已安装 Edge 的机器执行 npm ci、npm run build、npm test。其他 Chromium 通道可通过 BROWSER_CHANNEL 指定，例如 chrome。测试会在无头浏览器中读写剪贴板，运行前保存重要剪贴板内容。node test/fixture.js 用两条独立样本验证模板。测试不访问外部参考站点。

## 发布方式

从要发布的提交执行构建与测试。仅将 dist 中的静态文件（含 .nojekyll 与 LICENSE.txt）发布到 gh-pages 分支根目录。GitHub Pages 设置为从该分支的根目录部署。上线后复查首页、深链接、搜索、复制和窄屏布局。

## 许可范围

| 材料 | 许可 |
| --- | --- |
| 自有 JavaScript、模板、样式、构建与预览脚本、自动化测试 | [MIT](LICENSE)，复制或分发代码时保留版权与许可声明 |
| 有权授权的原创词条、示例提示词、文档正文和截图中的原创内容 | [CC BY 4.0](LICENSE-CONTENT.md)，复用时署名、链接来源和许可，并标注改动 |

生成的网页同时包含代码和内容，各部分分别适用上述许可。第三方依赖及外部参考资料遵循各自的许可。引用链接不代表获得转载权。
