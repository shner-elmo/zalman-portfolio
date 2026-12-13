const projects = document.querySelectorAll('.samples article')
const actions = [
  index => {
    const filter = ['', 'open', 'pro'][index]
    for (const project of projects) project.hidden = !!filter && !project.classList.contains(filter)
  },
  sata => {
    document.querySelector('#backtester output').textContent = sata ? '~142 s' : '79–83 s'
    const meter = document.querySelector('#meter')
    const ticks = sata ? 95 : 54
    const angle = Math.PI * ticks / 100
    meter.setAttribute('pathLength', ticks)
    meter.setAttribute('d', 'M-149 0 A149 149 0 0 1 ' + (-149 * Math.cos(angle)) + ' ' + (-149 * Math.sin(angle)))
  },
  extract => {
    document.querySelector('#flashtext2 output').textContent = extract ? '~2.5–3×' : 'Up to 10×'
    document.querySelector('.scale').style.clipPath = extract ? 'inset(0 70% 0 0)' : 'none'
  }
]
document.querySelectorAll('.switch').forEach((group, i) => {
  const buttons = group.querySelectorAll('button')
  buttons.forEach((button, index) => {
    button.onclick = () => {
      for (const option of buttons) option.setAttribute('aria-pressed', option === button)
      actions[i](index)
    }
  })
})
actions[1](0)
