document.getElementById('print')?.addEventListener('click',()=>window.print());
const files=[...document.querySelectorAll('[data-file]')];
if(files.length){
 const pages=[...document.querySelectorAll('.codepage')];
 function select(){
   const id=pages.find(page=>'#'+page.id===location.hash)?.id || pages[0].id;
   pages.forEach(page=>page.hidden=page.id!==id);
   files.forEach(file=>file.setAttribute('aria-current',String(file.hash==='#'+id)));
 }
 window.addEventListener('hashchange',select);
 select();
}
document.querySelector('[data-choose-from]')?.addEventListener('click',event=>{
 try{localStorage.setItem('zalman-new-design-choice-v1',event.currentTarget.dataset.chooseFrom)}catch{}
});
