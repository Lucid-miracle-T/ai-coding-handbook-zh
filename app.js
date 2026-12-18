const $=s=>document.querySelector(s)
if($('input')){
  const input=$('input'), buttons=[...document.querySelectorAll('nav button')]
  const cards=[...document.querySelectorAll('.card')]
  const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/[\s/_.-]+/g,'')
  function update(){
    const active=buttons.find(b=>b.getAttribute('aria-pressed')==='true')
    const query=normalize(input.value)
    const exact=cards.some(card=>JSON.parse(card.dataset.alias).some(a=>normalize(a)===query))
    let count=0
    for(const card of cards){
      const fields=[card.querySelector('h2').firstChild.textContent,card.querySelector('h2 span').textContent,...JSON.parse(card.dataset.alias)]
      card.hidden=(active!==buttons[0] && card.querySelector('em').textContent!==active.textContent)||!fields.some(f=>exact ? normalize(f)===query : normalize(f).includes(query))
      if(!card.hidden)count++
    }
    $('output').textContent='共 '+count+' 条'
    $('#empty').hidden=!!count
  }
  for(const b of buttons)b.onclick=()=>{
    buttons.forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
    update()
  }
  $('#clear').onclick=()=>{input.value='';buttons[0].click();input.focus()}
  input.oninput=update
  window.onpageshow=update
  document.addEventListener('keydown',e=>{
    if(e.key==='/' && e.target!==input && !e.ctrlKey && !e.metaKey){e.preventDefault();input.focus()}
  })
}
const copy=$('#copy')
if(copy)copy.onclick=async()=>{
  const p=$('#prompt')
  try{await navigator.clipboard.writeText(p.textContent);copy.textContent='已复制'}
  catch{window.getSelection().selectAllChildren(p);copy.textContent='请手动复制'}
  setTimeout(()=>copy.textContent='复制提示词',2500)
}
