document.getElementById('print')?.addEventListener('click', () => window.print());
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
