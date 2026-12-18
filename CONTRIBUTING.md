# 贡献指南
content/terms.json 是 UTF-8 JSON 对象数组。每项必填如下，内容为纯文本，禁止 HTML。

|字段|要求|
|---|---|
|slug / category|从 catalog.json 中按分类取稳定短名，唯一，不随标题改变|
|zh / en|中文名、完整英文名，字符串|
|aliases|字符串数组，包含缩写与常用别名|
|simple|一句话说明用途，用在卡片和详情开头|
|analogy|贴近生活的类比，不适合则为 null|
|explanation / scenario / misconception|分别用一句或两句解释含义、具体场景、错误理解与纠正|
|prompt|可直接交给助手的具体指令，写明检查目标和可验证输出，不适用时为 null|
|related|至少一个其他词条 slug，不重复|
|sources|至少一个对象，含 title、url（HTTPS）、status（verified 或 pending）。逐页核对支持的结论后才标 verified|

新增词条同步更新目录，来源核对方法写入 content/SOURCES.md。用原创例子，区分通用工程概念和厂商约定，避免绝对承诺。提交前复查变更范围、来源、授权和测试结果。通过独立分支提交，说明修改动机、验证方法与遗留疑点。
