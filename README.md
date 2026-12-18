# AI Coding Handbook 中文手册
面向第一次指挥编码助手的开发者。先查任务里的陌生词，再读例子和误区，最后把提示词中的任务换成自己的需求，检查实际输出。

当前为本地候选稿，尚未发布。见 [贡献指南](CONTRIBUTING.md) 和 [选型记录](RESEARCH.md)。

## 授权计划
拟将自有构建脚本、样式、模板和测试按 [MIT](https://opensource.org/license/mit) 提供，将原创词条、提示词与说明文档按 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 提供。网页同时承载两者，分别保留代码许可与内容署名、来源、许可链接和改动说明。外链材料由原权利人授权。公开前需确认权属、署名与许可文本，本草案尚未授予许可。

## 本地使用
需要 Node.js 22 或更新版本。仅构建和预览不需要安装第三方包。

```sh
npm run build
npm run preview
```

打开 [本地目录](http://127.0.0.1:4173/ai-coding-handbook-zh/)，用 Ctrl+C 结束服务。构建会重建 dist，勿在该目录保存手工修改。目录页按 / 聚焦搜索框。复制需要安全上下文（HTTPS 或本机回环地址），被拒绝时可手动复制选中的文本。

## 验证
在已安装 Edge 的机器执行 npm ci、npm run build、npm test。其他 Chromium 通道可通过 BROWSER_CHANNEL 指定，例如 chrome。测试会在无头浏览器中读写剪贴板，运行前保存重要剪贴板内容。node test/fixture.js 用两条独立样本验证模板。测试不访问外部参考站点。

## 发布清单
1. 确认所有贡献的许可范围与署名，补齐代码许可文件和网页内容署名。确认目标账号和仓库可用，获得公开授权。
2. 复核 [来源记录](content/SOURCES.md)，检查提交历史与构建产物。重新安装锁定依赖，构建并运行测试。
3. 只把 dist 的内容作为部署分支根目录，放置空的 .nojekyll 文件。在 [GitHub Pages 设置](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) 选择该分支根目录。不要发布整个工作区。
4. 部署后从真实 HTTPS 地址访问首页和深链接，检查样式、搜索、分类、剪贴板与手机布局，再决定是否对外宣布。失败时恢复上一个已验收的部署版本。
