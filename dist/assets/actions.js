document.getElementById('print')?.addEventListener('click', () => window.print());
document.querySelectorAll('[data-copy]').forEach(button => {
  button.addEventListener('click', async () => {
    const status = button.nextElementSibling;
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = 'Copied';
      status.textContent = 'Email address copied.';
    } catch {
      const address = button.previousElementSibling;
      const range = document.createRange();
      range.selectNodeContents(address);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.className = 'copyhint';
      status.textContent = 'Email selected. Use your device’s Copy command.';
    }
  });
});
const gallery = document.querySelector('.designlist');
if (gallery) {
  const frames = Array.from(gallery.querySelectorAll('.thumbnail'));
  const buttons = Array.from(document.querySelectorAll('[data-device]'));
  function sizeFrames() {
    const mobile = gallery.classList.contains('phone');
    frames.forEach(frame => {
      const scale = mobile ? Math.min(frame.clientWidth / 390, frame.clientHeight / 710) : frame.clientWidth / 1200;
      frame.style.setProperty('--scale', scale);
    });
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    gallery.classList.toggle('phone', button.dataset.device === 'mobile');
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    sizeFrames();
  }));
  sizeFrames();
  if ('ResizeObserver' in window) new ResizeObserver(sizeFrames).observe(gallery);
  else window.addEventListener('resize', sizeFrames);
}
