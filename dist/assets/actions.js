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
