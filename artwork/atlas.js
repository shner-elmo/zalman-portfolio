{
  // Keep the illustrative data and node positions stable between visits.
  let seed = 271
  function random() {
    seed = seed * 16807 % 2147483647
    return seed / 2147483647
  }
  const round = n => Math.round(n * 10) / 10
  const points = Array.from({length:540}, () => {
    const azimuth = random() * Math.PI * 2
    const z = random() * 2 - 1
    const r = 228 * Math.sqrt(1 - z*z)
    return {x:round(Math.cos(azimuth)*r), y:round(Math.sin(azimuth)*r), z:round(228*z)}
  })
  let network = ''
  for (const a of points) {
    for (const b of points) {
      if (a.z >= b.z || (a.x-b.x)**2 + (a.y-b.y)**2 + (a.z-b.z)**2 > 66**2) continue
      const alpha = a.z > 0 ? .45 : .14
      network += `<path d="M${a.x} ${a.y}L${b.x} ${b.y}" stroke="${a.x < 0 ? '#c7aaff' : '#77faff'}" opacity="${alpha}"/>`
    }
  }
  for (const {x,y,z} of points) {
    const r = round(.8 + random()**6 * 4)
    if (r>2) network += `<circle cx="${x}" cy="${y}" r="${r*6}" fill="url(#flare)"/>`
    network += `<circle cx="${x}" cy="${y}" r="${r}" fill="${z>0 ? '#fff' : '#88cbff'}"/>`
  }
  document.querySelector('#network').innerHTML = network

  const signal = [12,15,13,31,25,39,18,22,50,57,42,71,68,97,64,58,42,57,86,72,91,138,115,171,157,203,155,142,127,136,100,88,112,130,114,81,95,132,155,140,156,175,165,203]
  let layers = ''
  for (let i=0; i<=30; i++) {
    const start = 38+i*7.4
    const base = 406+i*3.3
    const line = signal.map((price,j) => {
      const x = round(start+j*11.1)
      const y = round(base-j*4.94-price*(.88+.22*Math.sin(i*.22+j*.21))-random()*8)
      if (i===30) layers += `<path d="M${x} ${y}V${round(base-j*4.94)}" stroke="#9cfcff" opacity=".44"/>`
      return x+','+y
    }).join(' ')
    const color = i===30 ? '#c1ffff' : 'hsl('+(237-i*2)+' 90% 67%)'
    layers += `<polygon points="${start},${base} ${line} ${start+477},${base-212}" fill="url(#peak)" opacity=".32"/>
      <polyline points="${line}" fill="none" stroke="${color}" stroke-width="${i===30?3:1.25}"/>`
  }
  document.querySelector('#market').innerHTML = layers
}
