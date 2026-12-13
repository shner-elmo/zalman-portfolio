const canvas = document.querySelector('canvas')
const context = canvas.getContext('2d')
const size = canvas.width
const field = context.createImageData(size, size)
const {sin, cos, PI} = Math
const tau = PI * 2

function render() {
  let seed = 19
  function random() {
    seed = seed * 16807 % 2147483647
    return seed / 2147483647
  }
  const pixels = field.data
  pixels.fill(0)
  function point(x,y,r,g,b,weight) {
    if(x<0 || x>=size-1 || y<0 || y>=size-1) return
    const k = 4 * (Math.floor(y) * size + Math.floor(x))
    const dx = x % 1, dy = y % 1
    function emit(i,a) {
      pixels[i] += r * a
      pixels[i+1] += g * a
      pixels[i+2] += b * a
      pixels[i+3] = 255
    }
    emit(k,weight*(1-dx)*(1-dy))
    emit(k+4,weight*dx*(1-dy))
    emit(k+4*size,weight*(1-dx)*dy)
    emit(k+4*size+4,weight*dx*dy)
  }
  for (let i=0; i<320; i++) {
    const v = tau*i/320
    const strength = .54 + random() ** 3 * 1.6
    for (let j=0; j<1320; j++) {
      const u = tau*(j + random()*.22)/1320
      const drift = random() ** 14
      const radius = .35 + .11*sin(3*u+v) + .035*cos(5*u-2*v) + drift*(random()-.5)*.52
      const twist = v+u*2
      const ring = .86 + radius*cos(twist)
      const x = ring*cos(u)
      const y = ring*sin(u)
      const z = radius*sin(twist)+.34*cos(2*u+.6)
      const depth = .64*z - .77*y
      const height = .64*y + .77*z
      const mix = Math.max(0, Math.min(1,.48+.48*height+.32*x))
      const scale = size*.325
      point(size/2+scale*(.53*x+.85*height),size/2+scale*(.53*height-.85*x),
        16+108*mix,225-152*mix,255,strength*(1+.48*depth)*(1+random()**30*5))
    }
  }
  context.putImageData(field,0,0)
  context.save()
  context.globalCompositeOperation = "lighter"
  context.globalAlpha = .55
  context.filter = "blur(14px)"
  context.drawImage(canvas,0,0)
  context.restore()
}
render()

const clock = new Intl.DateTimeFormat('en-US',{hour:'2-digit',minute:'2-digit',timeZone:'America/New_York'})
function updateTime() {
  document.querySelector('time').textContent = clock.format(new Date())
}
updateTime()
setInterval(updateTime,15000)
