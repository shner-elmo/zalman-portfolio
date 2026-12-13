{
  const key = 'zalman-portfolio.language'
  const italian = document.currentScript.dataset.italian
  if (italian) {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
    const inItaly = ['Europe/Rome', 'Europe/Vatican', 'Europe/San_Marino'].includes(zone)
    const fallback = inItaly || ((!zone || zone === 'UTC') && /^it(-|$)/i.test(navigator.language))
    try {
      const choice = localStorage.getItem(key)
      if (choice === 'it' || (!choice && fallback)) {
        location.replace(italian + location.search + location.hash)
      }
    } catch {
      // Keep both language links usable when browser storage is blocked.
    }
  }
  document.addEventListener('click', event => {
    const link = event.target.closest('.languages a')
    if (!link) return
    try {
      localStorage.setItem(key, link.lang)
    } catch {
      // The link still works without remembering the choice.
    }
  })
}
