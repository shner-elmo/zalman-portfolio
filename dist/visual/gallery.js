const gallery=document.querySelector('.gallery');
const cards=[...gallery.querySelectorAll('.choice')];
const modes=[...document.querySelectorAll('[data-mode]')];
const size=document.querySelector('[data-size]');
const storageKey='zalman-new-design-choice-v1';
let selected='';
try{selected=localStorage.getItem(storageKey)||''}catch{}
function resize(){
 const phone=gallery.classList.contains('phone');
 for(const card of cards){
  const box=card.querySelector('.visual');
  box.style.setProperty('--scale',phone?Math.min(box.clientWidth/390,box.clientHeight/685):box.clientWidth/1100);
 }
}
function updateSelection(){
 let name='';
 for(const card of cards){
  const chosen=card.dataset.slug===selected;
  const control=card.querySelector('[data-pick]');
  card.classList.toggle('chosen',chosen);
  control.setAttribute('aria-pressed',String(chosen));
  control.setAttribute('aria-label',(chosen?'Clear choice of ':'Choose ')+card.dataset.name);
  control.textContent=chosen?'Chosen':'Choose';
  if(chosen)name=card.dataset.name;
 }
 document.querySelector('#selection').textContent=name?'Your pick: '+name:'';
}
cards.forEach(card=>card.querySelector('[data-pick]').addEventListener('click',()=>{
 selected=selected===card.dataset.slug?'':card.dataset.slug;
 try{localStorage.setItem(storageKey,selected)}catch{}
 updateSelection();
}));
modes.forEach(button=>button.addEventListener('click',()=>{
 gallery.classList.toggle('phone',button.dataset.mode==='phone');
 modes.forEach(other=>other.setAttribute('aria-pressed',String(button===other)));
 resize();
}));
size.addEventListener('click',()=>{
 const large=gallery.classList.toggle('large');
 size.setAttribute('aria-pressed',String(large));
 size.textContent=large?'Compact previews':'Enlarge previews';
 resize();
});
updateSelection();
resize();
if('ResizeObserver' in window){const observer=new ResizeObserver(resize);cards.forEach(c=>observer.observe(c.querySelector('.visual')))}else window.addEventListener('resize',resize);
