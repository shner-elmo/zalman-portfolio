const win=document.querySelector('main')
const paper=document.querySelector('.paper')
const title=document.querySelector('header strong')
const task=document.querySelector('#task')
const menu=document.querySelector('#menu')
const [minimize,maximize,closeWindow]=document.querySelectorAll('header button')
function showWindow(){
  win.hidden=false
  task.hidden=false
  task.setAttribute('aria-pressed','true')
  win.focus({preventScroll:true})
}
function openPage(){
  if(win.classList.contains('home')){
    const active=document.getElementById(location.hash.slice(1))
    const page=active?.parentElement===paper?active:document.getElementById('about')
    for(const section of paper.children)section.hidden=section!==page
    const shortcut=document.querySelector('nav a[href="#'+page.id+'"]')
    title.textContent=shortcut.textContent
    title.previousElementSibling.src=shortcut.firstElementChild.src
    win.classList.toggle('welcome',page.id==='about')
  }
  task.textContent=title.textContent
  paper.scrollTop=0
  showWindow()
}
window.addEventListener('hashchange',openPage)
document.addEventListener('click',event=>{
  const link=event.target.closest('a')
  if(!link)return
  menu.hidePopover?.()
  if(link.getAttribute('href').startsWith('#')&&link.hash===location.hash)openPage()
})
minimize.onclick=()=>{
  win.hidden=true
  task.setAttribute('aria-pressed','false')
  task.focus()
}
task.onclick=()=>win.hidden?showWindow():minimize.click()
maximize.onclick=()=>maximize.setAttribute('aria-label',win.classList.toggle('full')?'Restore':'Maximize')
closeWindow.onclick=()=>{
  win.hidden=task.hidden=true
  document.querySelector('nav a').focus()
}
const clock=document.querySelector('time')
function tick(){clock.textContent=new Date().toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'})}
tick()
setInterval(tick,10000)
openPage()
