const choices = document.querySelector('.choices')
const tabs = [...choices.children]
const panels = document.querySelectorAll('.previews article')

function repeat(n, draw) {
  return Array.from({ length: n }, (_, i) => draw(i)).join('')
}
const dot = (x,y,r=3) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor"/>`
const illustrations = [
  () => repeat(32, i => `<path transform="translate(${i*3-45} ${80-i*2})" d="M0 130 50 92 70 110 120 67 150 79 210 17 225 34 248 20 302 93 333 65 366 86 436 11 460 30 500 -9 530 5 610 -52"/>`),
  () => repeat(39, i => repeat(12, j => {
    const r = 1.8 + 1.6 * Math.sin(j*27+i*15)
    return dot(34+i*14, 36+j*14, r) + (r>3.37 ? `<circle cx="${34+i*14}" cy="${36+j*14}" r="7"/>` : '')
  })),
  () => repeat(3,i=>repeat(3,j=>`<g transform="translate(${300+(i-j)*70} ${36+(i+j)*29})">
    <path fill="#0b1125" d="M-61 0 0 -25 61 0V55L0 80 -61 55Z"/>
    ${repeat(9,k=>`<path d="M-61 ${k*6}l61 25 61 -25"/>`)}</g>`)),
  () => repeat(22,i=>`<path d="M0 48H164C${190+i*8} 48 ${195+i*8} 188 430 188H600" transform="translate(0 ${i*2-20})"/>${dot(95+i*20,48+140*i/21,1.8)}`),
  () => repeat(8,i=>{
    const x = 300+167*Math.cos(i*Math.PI/4), y = 116+74*Math.sin(i*Math.PI/4)
    return `<path d="M300 116L${x} ${y}"/>`+dot(x,y,5)+repeat(14,j=>{
      const a=j*2.4, b=x+Math.cos(a)*35, c=y+Math.sin(a)*32
      return `<path opacity=".5" d="M${x} ${y}L${b} ${c}"/>` +dot(b,c,2)
    })
  }) + dot(300,116,9),
  () => repeat(5,i=>repeat(2**i,j=>{
    const x=70+i*115, y=232*(j+.5)/2**i
    return dot(x,y,7-i)+(i===4?'':repeat(2,k=>`<path d="M${x} ${y}c60 0 55 ${(k-.5)*116/2**i} 115 ${(k-.5)*116/2**i}"/>`))
  }))
]
function select(index) {
  tabs.forEach((tab, i) => {
    tab.setAttribute('aria-selected', i === index)
    tab.tabIndex = i === index ? 0 : -1
    panels[i].hidden = i !== index
  })
}
choices.setAttribute('role','tablist')
choices.setAttribute('aria-label','Projects')
const narrow = matchMedia('(max-width:850px)')
function orient() {
  choices.setAttribute('aria-orientation', narrow.matches ? 'horizontal' : 'vertical')
}
orient()
narrow.addEventListener('change',orient)
tabs.forEach((tab,i)=>{
  const panel = panels[i]
  const artwork = illustrations[i]()
  panel.insertAdjacentHTML('afterbegin', `<svg aria-hidden="true" viewBox="0 0 600 232" stroke="currentColor" fill="none">${artwork}</svg>`)
  panel.id = 'preview-'+i
  panel.setAttribute('role','tabpanel')
  panel.setAttribute('aria-labelledby',tab.id = 'choice-'+i)
  panel.tabIndex = 0
  tab.setAttribute('role','tab')
  tab.setAttribute('aria-controls',panel.id)
  tab.addEventListener('click',event=>{
    if(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    select(i)
  })
  tab.addEventListener('keydown',event=>{
    const next = {ArrowDown:i+1, ArrowRight:i+1, ArrowUp:i-1, ArrowLeft:i-1, Home:0, End:tabs.length-1, ' ':i}[event.key]
    if(next === undefined) return
    event.preventDefault()
    const index = (next+tabs.length)%tabs.length
    select(index)
    tabs[index].focus()
  })
})
select(0)
