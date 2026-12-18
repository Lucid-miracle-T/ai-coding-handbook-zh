const groups={'开发基础':['git','pull-request']}
const sample=groups['开发基础'].map((slug,i)=>({
  slug,category:'开发基础',zh:i?'拉取请求':'版本控制',en:i?'Pull Request':'Git',aliases:[i?'PR':'仓库'],
  simple:'简述',analogy:i?'比如写一封申请信。':null,explanation:i?'使用 Git 管理版本。':'说明',scenario:'情境',misconception:'误区',prompt:'请核对 A & B 的差异。',
  related:[groups['开发基础'][1-i]],sources:[{title:'示例',url:'https://example.org',status:'pending'}]
}))
export {groups,sample}
